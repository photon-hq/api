package transport

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"runtime"
	"strings"
	"time"
)

const (
	photonVersionHeader = "Photon-Version"
	maxBufferedBody     = 8 << 20
)

type Config struct {
	BaseURL        string
	HTTPClient     *http.Client
	TokenSource    func(context.Context) (string, error)
	Headers        http.Header
	HeaderProvider func(context.Context) (http.Header, error)
	Product        string
	MaxRetries     int
	BaseDelay      time.Duration
	MaxDelay       time.Duration
	MaxRetryAfter  time.Duration
}

type Option func(*Config)

type Defaults struct {
	BaseURL    string
	APIVersion string
	SDKVersion string
}

// Client holds the transport state shared by every service of a dated client.
type Client struct {
	config     Config
	apiVersion string
	userAgent  string
}

// userAgentHeader is the User-Agent the client sends, in RFC 9110 product
// syntax: the caller's product tokens first, then
// photon-api-go/<version> (<os>; <arch>) go/<version>.
func userAgentHeader(product, sdkVersion string) string {
	sdk := fmt.Sprintf("photon-api-go/%s (%s; %s) go/%s",
		sdkVersion, runtime.GOOS, runtime.GOARCH, strings.TrimPrefix(runtime.Version(), "go"))
	if product = strings.TrimSpace(product); product != "" {
		return product + " " + sdk
	}
	return sdk
}

func New(defaults Defaults, opts []Option) *Client {
	cfg := Config{
		BaseURL:       defaults.BaseURL,
		HTTPClient:    http.DefaultClient,
		Headers:       http.Header{},
		MaxRetries:    defaultMaxRetries,
		BaseDelay:     defaultBaseDelay,
		MaxDelay:      defaultMaxDelay,
		MaxRetryAfter: DefaultMaxRetryAfter,
	}
	for _, opt := range opts {
		opt(&cfg)
	}
	return &Client{
		config: cfg, apiVersion: defaults.APIVersion,
		userAgent: userAgentHeader(cfg.Product, defaults.SDKVersion),
	}
}

func (c *Client) pinVersion(req *http.Request) {
	if req.Header == nil {
		req.Header = make(http.Header)
	}
	for name := range req.Header {
		if strings.EqualFold(name, photonVersionHeader) {
			delete(req.Header, name)
		}
	}
	req.Header.Set(photonVersionHeader, c.apiVersion)
}

func (c *Client) configuredHeaders(ctx context.Context, header http.Header) error {
	for k, v := range c.config.Headers {
		header[k] = append([]string(nil), v...)
	}
	if c.config.HeaderProvider != nil {
		extra, err := c.config.HeaderProvider(ctx)
		if err != nil {
			return err
		}
		for k, v := range extra {
			header[http.CanonicalHeaderKey(k)] = append([]string(nil), v...)
		}
	}
	return nil
}

func (c *Client) attachAuthorization(ctx context.Context, header http.Header) error {
	if c.config.TokenSource == nil || header.Get("Authorization") != "" {
		return nil
	}
	token, err := c.config.TokenSource(ctx)
	if err != nil {
		return err
	}
	header.Set("Authorization", "Bearer "+token)
	return nil
}

func (c *Client) EventTarget(ctx context.Context) (string, http.Header, error) {
	header := make(http.Header)
	header.Set("User-Agent", c.userAgent)
	if err := c.configuredHeaders(ctx, header); err != nil {
		return "", nil, err
	}
	if err := c.attachAuthorization(ctx, header); err != nil {
		return "", nil, err
	}
	for name := range header {
		lower := strings.ToLower(name)
		switch lower {
		case "host", "connection", "upgrade", "content-length", "transfer-encoding":
			delete(header, name)
		default:
			if strings.HasPrefix(lower, "sec-websocket-") {
				delete(header, name)
			}
		}
	}
	return c.config.BaseURL, header, nil
}

// Do runs a request with retries and decodes a 2xx response into out, which is
// nil (discard), *BinaryResponse, *Redirect or a JSON target.
func (c *Client) Do(ctx context.Context, spec *RequestSpec, out any, opts []RequestOption) error {
	cfg := RequestConfig{Header: http.Header{}}
	for _, opt := range opts {
		if opt != nil {
			opt(&cfg)
		}
	}

	target, err := spec.target(c.config.BaseURL)
	if err != nil {
		return err
	}

	var payload []byte
	var contentType string
	switch {
	case spec.hasJSON:
		var err error
		if payload, err = json.Marshal(spec.jsonBody); err != nil {
			return fmt.Errorf("photonapi: %s: encode request body: %w", spec.operationID, err)
		}
		contentType = "application/json"
	case spec.hasFile:
		if spec.file == nil {
			return fmt.Errorf("photonapi: %s: no file to upload: Body is nil", spec.operationID)
		}
		var err error
		if payload, contentType, err = spec.file.encode(spec.metadata); err != nil {
			return fmt.Errorf("photonapi: %s: encode request body: %w", spec.operationID, err)
		}
	}

	header := http.Header{}
	header.Set("Accept", spec.Accept)
	header.Set("User-Agent", c.userAgent)
	if contentType != "" {
		header.Set("Content-Type", contentType)
	}
	if err := c.configuredHeaders(ctx, header); err != nil {
		return &TransportError{OperationID: spec.operationID, Err: err}
	}
	for k, v := range spec.header {
		header[http.CanonicalHeaderKey(k)] = append([]string(nil), v...)
	}
	for k, v := range cfg.Header {
		header[k] = append([]string(nil), v...)
	}
	if spec.Idempotent && header.Get("Idempotency-Key") == "" {
		header.Set("Idempotency-Key", newIdempotencyKey())
	}
	idempotencyKey := header.Get("Idempotency-Key")

	retryable := spec.Safe || isIdempotentMethod(spec.method) || idempotencyKey != ""
	attempts := 1
	if retryable {
		attempts += c.config.MaxRetries
	}
	// replay returns a fresh body per attempt, without a Close method so the
	// transport never closes the caller's reader.
	var replay func() (io.Reader, error)
	switch {
	case payload != nil:
		replay = func() (io.Reader, error) { return bytes.NewReader(payload), nil }
	case spec.RawBody != nil:
		// Sections start at the reader's current offset, matching what a plain
		// Read would send, and each attempt gets a fresh one so a transport
		// still reading the previous attempt cannot race with the replay.
		if r, ok := spec.RawBody.(io.ReaderAt); ok {
			if seeker, ok := spec.RawBody.(io.Seeker); ok {
				start, err := seeker.Seek(0, io.SeekCurrent)
				if err != nil {
					return &TransportError{OperationID: spec.operationID, Err: err}
				}
				n := spec.Length
				if n <= 0 {
					// Unknown length: size it by seeking, then restore the offset.
					if end, err := seeker.Seek(0, io.SeekEnd); err == nil && end >= start {
						n = end - start
					}
					if _, err := seeker.Seek(start, io.SeekStart); err != nil {
						return &TransportError{OperationID: spec.operationID, Err: err}
					}
				}
				if n > 0 {
					replay = func() (io.Reader, error) { return io.NewSectionReader(r, start, n), nil }
				}
			} else if spec.Length > 0 {
				replay = func() (io.Reader, error) { return io.NewSectionReader(r, 0, spec.Length), nil }
			}
		}
		if replay == nil {
			// A one-shot stream cannot be replayed. Buffer it, up to a cap,
			// only when the request may be retried.
			once := struct{ io.Reader }{spec.RawBody}
			replay = func() (io.Reader, error) { return once, nil }
			if attempts > 1 {
				buffered, err := io.ReadAll(io.LimitReader(spec.RawBody, maxBufferedBody+1))
				if err != nil {
					return fmt.Errorf("photonapi: %s: read request body: %w", spec.operationID, err)
				}
				if int64(len(buffered)) > maxBufferedBody {
					// Too large to hold for a replay: send it once.
					rest := io.MultiReader(bytes.NewReader(buffered), spec.RawBody)
					once = struct{ io.Reader }{rest}
					attempts = 1
				} else {
					replay = func() (io.Reader, error) { return bytes.NewReader(buffered), nil }
				}
			} else {
				attempts = 1
			}
		}
	}

	httpClient := c.config.HTTPClient
	if checkRedirect := httpClient.CheckRedirect; spec.Redirect || checkRedirect != nil {
		clone := *httpClient
		clone.CheckRedirect = func(req *http.Request, via []*http.Request) error {
			if spec.Redirect {
				return http.ErrUseLastResponse
			}
			if err := checkRedirect(req, via); err != nil {
				return err
			}
			c.pinVersion(req)
			return nil
		}
		httpClient = &clone
	}

	var lastErr error
	sentIdempotencyKey := ""
	for attempt := 1; attempt <= attempts; attempt++ {
		var body io.Reader
		if replay != nil {
			var err error
			if body, err = replay(); err != nil {
				return &TransportError{OperationID: spec.operationID, IdempotencyKey: sentIdempotencyKey, Err: err}
			}
		}
		req, err := http.NewRequestWithContext(ctx, spec.method, target, body)
		if err != nil {
			return &TransportError{OperationID: spec.operationID, IdempotencyKey: sentIdempotencyKey, Err: err}
		}
		req.Header = header.Clone()
		if spec.Length > 0 {
			req.ContentLength = spec.Length
		}
		if err := c.attachAuthorization(ctx, req.Header); err != nil {
			return &TransportError{OperationID: spec.operationID, IdempotencyKey: sentIdempotencyKey, Err: err}
		}
		c.pinVersion(req)

		sentIdempotencyKey = idempotencyKey
		resp, err := httpClient.Do(req)
		if err != nil {
			lastErr = &TransportError{OperationID: spec.operationID, IdempotencyKey: sentIdempotencyKey, Err: err}
			if attempt < attempts && ctx.Err() == nil {
				delay, _ := c.backoff(attempt, nil)
				if sleepErr := sleep(ctx, delay); sleepErr != nil {
					return lastErr
				}
				continue
			}
			return lastErr
		}
		if attempt < attempts && (retryableStatuses[resp.StatusCode] || (resp.StatusCode == http.StatusConflict && sentIdempotencyKey != "")) {
			delay, ok := c.backoff(attempt, resp)
			shouldRetry := ok && retryableStatuses[resp.StatusCode]
			if ok && !shouldRetry {
				raw, readErr := io.ReadAll(io.LimitReader(resp.Body, errorBodyCap))
				if readErr == nil && isIdempotencyInProgress(raw) {
					shouldRetry = true
				} else {
					resp.Body = struct {
						io.Reader
						io.Closer
					}{io.MultiReader(bytes.NewReader(raw), resp.Body), resp.Body}
				}
			}
			if shouldRetry {
				_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, errorBodyCap))
				resp.Body.Close()
				if sleepErr := sleep(ctx, delay); sleepErr != nil {
					return &TransportError{OperationID: spec.operationID, IdempotencyKey: sentIdempotencyKey, Err: sleepErr}
				}
				continue
			}
		}
		return finish(spec, resp, out, cfg.Info, sentIdempotencyKey, c.apiVersion)
	}
	return lastErr
}
