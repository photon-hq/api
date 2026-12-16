package eventwire

import (
	"context"
	"encoding/json"
	"errors"
	"iter"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/coder/websocket"
	"github.com/photon-hq/api/packages/go/internal/transport"
)

const setupTimeout = 10 * time.Second
const queueLimit = 128
const ackID = "1"
const maxSequence = (1 << 53) - 1

type SubscribeOptions struct {
	ProjectID string
	StartSeq  uint64
}

type EventStreamItem[T any] interface {
	eventStreamItem(T)
}

type EventStreamStarted[T any] struct {
	StartSeq uint64
}

func (EventStreamStarted[T]) eventStreamItem(T) {}

type EventDelivery[T any] struct {
	Event T
	Seq   uint64
}

func (EventDelivery[T]) eventStreamItem(T) {}

type EventUndecodable[T any] struct {
	Seq uint64
	Err error
}

func (EventUndecodable[T]) eventStreamItem(T) {}

type EventStreamErrorKind string

const (
	EventStreamConnectFailed EventStreamErrorKind = "connectFailed"
	EventStreamTimeout       EventStreamErrorKind = "timeout"
	EventStreamDisconnected  EventStreamErrorKind = "disconnected"
	EventStreamProtocol      EventStreamErrorKind = "protocol"
	EventStreamQueueFull     EventStreamErrorKind = "queueFull"
	EventStreamRejected      EventStreamErrorKind = "rejected"
)

type EventStreamError struct {
	Kind    EventStreamErrorKind
	Message string
	// Rejection metadata is meaningful only when Kind is EventStreamRejected.
	// An absent reason is empty; an absent retry delay is nil.
	Code         string
	Reason       string
	Retryable    bool
	RetryAfterMS *uint64
}

func (e *EventStreamError) Error() string { return "photonapi: " + e.Message }

type phase uint8

const (
	connecting phase = iota
	joiningNamespace
	awaitingAck
	streaming
)

type subscription struct {
	phase        phase
	heartbeat    time.Duration
	requestedSeq uint64
}

type wireError struct {
	Code              string   `json:"code"`
	Reason            string   `json:"reason"`
	Fatal             *bool    `json:"fatal"`
	Retryable         *bool    `json:"retryable"`
	RetryAfterMS      *uint64  `json:"retryAfterMs"`
	SupportedVersions []string `json:"supportedVersions"`
}

func (e wireError) rejection(version string) error {
	var code transport.APIVersionErrorCode
	switch e.Reason {
	case "api_version_invalid":
		code = transport.InvalidAPIVersionCode
	case "api_version_retired":
		code = transport.RetiredAPIVersionCode
	default:
		if e.Code == "" || e.Retryable == nil ||
			(e.RetryAfterMS != nil && (*e.RetryAfterMS == 0 || *e.RetryAfterMS > maxSequence)) {
			return &EventStreamError{Kind: EventStreamProtocol, Message: "invalid event rejection"}
		}
		return &EventStreamError{
			Kind: EventStreamRejected, Message: "event subscription rejected",
			Code: e.Code, Reason: e.Reason, Retryable: *e.Retryable, RetryAfterMS: e.RetryAfterMS,
		}
	}
	return &transport.APIVersionError{
		Requested: version, SupportedVersions: e.SupportedVersions, Code: code,
		Origin: &transport.WebSocketAPIVersionErrorOrigin{},
	}
}

func Subscribe[T any](
	ctx context.Context, client *transport.Client, options SubscribeOptions, version string,
	read func([]byte) (EventEnvelope, error), parse func(EventEnvelope) (T, error),
) iter.Seq2[EventStreamItem[T], error] {
	return func(yield func(EventStreamItem[T], error) bool) {
		ctx, cancel := context.WithCancel(ctx)
		defer cancel()
		started := make(chan EventStreamStarted[T], 1)
		queue := make(chan EventStreamItem[T], queueLimit)
		done := make(chan error, 1)
		go func() {
			onStart := func(seq uint64) { started <- EventStreamStarted[T]{StartSeq: seq} }
			deliver := func(raw json.RawMessage, seq uint64) error {
				envelope, err := read(raw)
				var event T
				if err == nil {
					event, err = parse(envelope)
				}
				var item EventStreamItem[T] = EventDelivery[T]{Event: event, Seq: seq}
				if err != nil {
					item = EventUndecodable[T]{Seq: seq, Err: err}
				}
				select {
				case queue <- item:
					return nil
				case <-ctx.Done():
					return ctx.Err()
				}
			}
			done <- runSubscription(ctx, client, options, version, onStart, deliver)
			close(started)
			close(queue)
		}()
		select {
		case start, ok := <-started:
			if ok && (ctx.Err() != nil || !yield(start, nil)) {
				return
			}
		case <-ctx.Done():
			return
		}
		for item := range queue {
			if ctx.Err() != nil || !yield(item, nil) {
				return
			}
		}
		if err := <-done; err != nil && ctx.Err() == nil {
			yield(nil, err)
		}
	}
}

func runSubscription(
	ctx context.Context, client *transport.Client, options SubscribeOptions, version string,
	onStart func(uint64), deliver func(json.RawMessage, uint64) error,
) error {
	if options.ProjectID == "" || options.StartSeq > maxSequence {
		return &EventStreamError{Kind: EventStreamProtocol, Message: "expected a project ID and a safe startSeq"}
	}
	if client == nil {
		return &EventStreamError{Kind: EventStreamConnectFailed, Message: "expected an initialized client"}
	}
	setup, cancel := context.WithTimeout(ctx, setupTimeout)
	defer cancel()
	baseURL, headers, err := client.EventTarget(setup)
	if err != nil {
		return &EventStreamError{Kind: EventStreamConnectFailed, Message: "could not resolve event connection headers"}
	}
	endpoint, err := url.Parse(baseURL)
	if err != nil || endpoint.Host == "" || endpoint.User != nil {
		return &EventStreamError{Kind: EventStreamConnectFailed, Message: "expected an HTTP API origin"}
	}
	switch endpoint.Scheme {
	case "https":
		endpoint.Scheme = "wss"
	case "http":
		endpoint.Scheme = "ws"
	default:
		return &EventStreamError{Kind: EventStreamConnectFailed, Message: "expected an HTTP API origin"}
	}
	endpoint.Path = "/v1/projects/" + options.ProjectID + "/events/ws"
	endpoint.RawPath = "/v1/projects/" + url.PathEscape(options.ProjectID) + "/events/ws"
	endpoint.RawQuery = "EIO=4&transport=websocket"
	endpoint.Fragment = ""
	httpClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error {
		return http.ErrUseLastResponse
	}}
	conn, _, err := websocket.Dial(setup, endpoint.String(), &websocket.DialOptions{
		HTTPHeader: headers, HTTPClient: httpClient,
	})
	if err != nil {
		if errors.Is(err, context.DeadlineExceeded) {
			return &EventStreamError{Kind: EventStreamTimeout, Message: "event stream connection timed out"}
		}
		return &EventStreamError{Kind: EventStreamConnectFailed, Message: "could not connect to the event stream"}
	}
	defer conn.CloseNow()
	conn.SetReadLimit(16 << 20)
	session := subscription{phase: connecting, requestedSeq: options.StartSeq}
	for {
		active := setup
		stop := func() {}
		if session.phase == streaming {
			active, stop = context.WithTimeout(ctx, session.heartbeat)
		}
		kind, payload, err := conn.Read(active)
		if err != nil {
			stop()
			if errors.Is(err, context.DeadlineExceeded) {
				return &EventStreamError{Kind: EventStreamTimeout, Message: "event stream timed out"}
			}
			return &EventStreamError{Kind: EventStreamDisconnected, Message: "event stream disconnected"}
		}
		var packet string
		if kind != websocket.MessageText {
			stop()
			return &EventStreamError{Kind: EventStreamProtocol, Message: "expected a text Socket.IO packet"}
		}
		packet, err = session.advance(string(payload), version, onStart, deliver)
		if err == nil && packet != "" {
			if conn.Write(active, websocket.MessageText, []byte(packet)) != nil {
				err = &EventStreamError{Kind: EventStreamDisconnected, Message: "could not send a Socket.IO packet"}
			}
		}
		stop()
		if err != nil {
			return err
		}
	}
}

func (s *subscription) advance(
	packet, version string, onStart func(uint64), deliver func(json.RawMessage, uint64) error,
) (string, error) {
	protocol := &EventStreamError{Kind: EventStreamProtocol, Message: "unexpected Socket.IO packet"}
	if packet == "" {
		return "", protocol
	}
	switch {
	case packet == "1", packet == "41":
		return "", &EventStreamError{Kind: EventStreamDisconnected, Message: "event stream disconnected"}
	case s.phase != connecting && packet[0] == '2':
		return "3" + packet[1:], nil
	case strings.HasPrefix(packet, "44"):
		return "", &EventStreamError{Kind: EventStreamConnectFailed, Message: "event namespace connection rejected"}
	case s.phase == connecting && packet[0] == '0':
		var handshake struct {
			PingInterval int64 `json:"pingInterval"`
			PingTimeout  int64 `json:"pingTimeout"`
		}
		if json.Unmarshal([]byte(packet[1:]), &handshake) != nil ||
			handshake.PingInterval <= 0 || handshake.PingInterval > 600_000 ||
			handshake.PingTimeout <= 0 || handshake.PingTimeout > 600_000 {
			return "", protocol
		}
		s.heartbeat = time.Duration(handshake.PingInterval+handshake.PingTimeout) * time.Millisecond
		s.phase = joiningNamespace
		return "40", nil
	case s.phase == joiningNamespace && (packet == "40" || strings.HasPrefix(packet, "40{")):
		s.phase = awaitingAck
		body, _ := json.Marshal([]any{"subscribe", map[string]any{"startSeq": s.requestedSeq, "apiVersion": version}})
		return "42" + ackID + string(body), nil
	case s.phase == awaitingAck && strings.HasPrefix(packet, "43"+ackID+"["):
		var args []struct {
			OK         *bool     `json:"ok"`
			APIVersion string    `json:"apiVersion"`
			StartSeq   *uint64   `json:"startSeq"`
			Error      wireError `json:"error"`
		}
		if json.Unmarshal([]byte(packet[3:]), &args) != nil || len(args) != 1 || args[0].OK == nil {
			return "", protocol
		}
		ack := args[0]
		if !*ack.OK {
			return "", ack.Error.rejection(version)
		}
		if ack.APIVersion == "" || ack.StartSeq == nil || *ack.StartSeq > maxSequence {
			return "", protocol
		}
		if ack.APIVersion != version {
			return "", &EventStreamError{Kind: EventStreamProtocol, Message: "event subscription acknowledged a different API version"}
		}
		s.phase = streaming
		onStart(*ack.StartSeq)
		return "", nil
	case (s.phase == awaitingAck || s.phase == streaming) && strings.HasPrefix(packet, "42["):
		var args []json.RawMessage
		var event string
		if json.Unmarshal([]byte(packet[2:]), &args) != nil || len(args) < 2 ||
			json.Unmarshal(args[0], &event) != nil {
			return "", protocol
		}
		switch event {
		case "delivery_error":
			var frame wireError
			if json.Unmarshal(args[1], &frame) != nil {
				return "", protocol
			}
			if frame.Fatal == nil || *frame.Fatal {
				return "", frame.rejection(version)
			}
		case "delivery":
			if s.phase != streaming || len(args) < 3 {
				return "", protocol
			}
			var metadata struct {
				Seq uint64 `json:"seq"`
			}
			if json.Unmarshal(args[2], &metadata) != nil || metadata.Seq == 0 || metadata.Seq > maxSequence {
				return "", protocol
			}
			return "", deliver(args[1], metadata.Seq)
		}
		return "", nil
	default:
		return "", protocol
	}
}
