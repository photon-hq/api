package photonapi

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/photon-hq/api/packages/go/internal/transport"
)

// HeaderProvider returns headers to add to every request, for example a
// rotating credential.
type HeaderProvider func(ctx context.Context) (http.Header, error)

// TokenSource returns the bearer token for a request.
type TokenSource func(ctx context.Context) (string, error)

// Option configures a dated client.
type Option = transport.Option

// WithBaseURL overrides the API origin (the dated package's DefaultBaseURL).
func WithBaseURL(baseURL string) Option {
	return func(c *transport.Config) { c.BaseURL = strings.TrimRight(baseURL, "/") }
}

// WithAPIKey authenticates every request with a static bearer credential, such
// as a project API key or an account service key.
func WithAPIKey(key string) Option {
	return WithTokenSource(func(context.Context) (string, error) { return key, nil })
}

// WithTokenSource authenticates every request with a bearer token fetched per
// request, for OAuth access tokens that refresh.
func WithTokenSource(source TokenSource) Option {
	return func(c *transport.Config) { c.TokenSource = source }
}

// WithHTTPClient replaces the underlying *http.Client.
func WithHTTPClient(client *http.Client) Option {
	return func(c *transport.Config) { c.HTTPClient = client }
}

// WithHeader adds a static header to every request.
func WithHeader(key, value string) Option {
	return func(c *transport.Config) { c.Headers.Add(key, value) }
}

// WithHeaderProvider adds headers computed per request.
func WithHeaderProvider(provider HeaderProvider) Option {
	return func(c *transport.Config) { c.HeaderProvider = provider }
}

// WithUserAgent puts your application's product tokens, such as
// "myapp/1.2.3", in front of the client's own in the User-Agent header. An
// empty or blank value adds nothing. A User-Agent set with WithHeader,
// WithHeaderProvider or WithRequestHeader replaces the whole value.
func WithUserAgent(product string) Option {
	return func(c *transport.Config) { c.Product = product }
}

// WithMaxRetries sets how many times a retryable request is retried (default 2).
// Zero disables retries.
func WithMaxRetries(n int) Option {
	return func(c *transport.Config) { c.MaxRetries = max(n, 0) }
}

// WithRetryDelay sets the exponential backoff base and cap (default 500ms, 8s).
func WithRetryDelay(base, maximum time.Duration) Option {
	return func(c *transport.Config) { c.BaseDelay, c.MaxDelay = base, maximum }
}

// DefaultMaxRetryAfter is the longest server-requested Retry-After delay the
// client honours by default.
const DefaultMaxRetryAfter = transport.DefaultMaxRetryAfter

// WithMaxRetryAfter caps the Retry-After delay the client will wait for.
func WithMaxRetryAfter(d time.Duration) Option {
	return func(c *transport.Config) { c.MaxRetryAfter = d }
}

// RequestOption customises a single call.
type RequestOption = transport.RequestOption

// WithRequestHeader sets a header on one call.
func WithRequestHeader(key, value string) RequestOption {
	return func(r *transport.RequestConfig) { r.Header.Set(key, value) }
}

// WithResponseInfo stores the response status, headers, request ID and API
// version in info.
func WithResponseInfo(info *ResponseInfo) RequestOption {
	return func(r *transport.RequestConfig) { r.Info = info }
}

// ResponseInfo describes the HTTP response of a call.
type ResponseInfo = transport.ResponseInfo

// BinaryResponse is a raw response body. The caller must close Body.
type BinaryResponse = transport.BinaryResponse

// Redirect is a 3xx response the client does not follow, such as the start of
// a browser sign-in.
type Redirect = transport.Redirect
