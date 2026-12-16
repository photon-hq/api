package photonapi

import (
	"errors"
	"net/http"
	"strings"

	"github.com/photon-hq/api/packages/go/internal/eventwire"
	standardwebhooks "github.com/standard-webhooks/standard-webhooks/libraries/go"
)

// EventEnvelope is routing metadata authenticated by a webhook signature or an authenticated socket.
type EventEnvelope = eventwire.EventEnvelope

// ReadEventEnvelope reads the JSON bytes of an event that arrived over your own
// authenticated connection to Photon, such as a Socket.IO subscription.
// This function does not verify signatures; for webhooks, use [VerifyWebhook] instead.
func ReadEventEnvelope(payload []byte) (EventEnvelope, error) {
	return eventwire.Read(payload)
}

type EventDecodeError = eventwire.EventDecodeError
type EventDecodeErrorKind = eventwire.EventDecodeErrorKind

const (
	EventDecodeMalformed       = eventwire.EventDecodeMalformed
	EventDecodeVersionMismatch = eventwire.EventDecodeVersionMismatch
)

type EventStreamError = eventwire.EventStreamError
type EventStreamErrorKind = eventwire.EventStreamErrorKind

const (
	EventStreamConnectFailed = eventwire.EventStreamConnectFailed
	EventStreamTimeout       = eventwire.EventStreamTimeout
	EventStreamDisconnected  = eventwire.EventStreamDisconnected
	EventStreamProtocol      = eventwire.EventStreamProtocol
	EventStreamQueueFull     = eventwire.EventStreamQueueFull
	EventStreamRejected      = eventwire.EventStreamRejected
)

type SubscribeOptions = eventwire.SubscribeOptions

// EventStreamItem is one of EventStreamStarted, EventDelivery or EventUndecodable.
type EventStreamItem[T any] = eventwire.EventStreamItem[T]

// EventStreamStarted carries the acknowledged cursor before any delivery.
type EventStreamStarted[T any] = eventwire.EventStreamStarted[T]

// EventDelivery carries a decoded event and its sequence.
type EventDelivery[T any] = eventwire.EventDelivery[T]

// EventUndecodable carries a delivery's sequence and its *EventDecodeError
// without ending the subscription.
type EventUndecodable[T any] = eventwire.EventUndecodable[T]

// WebhookVerificationError is returned by VerifyWebhook when a delivery fails
// verification: missing or invalid headers, a timestamp more than five minutes
// away, or no matching signature. Answer it with 400 and do not act on it.
type WebhookVerificationError struct {
	reason string
}

func (e *WebhookVerificationError) Error() string {
	return "photonapi: webhook verification failed: " + e.reason
}

// ErrInvalidWebhookSecret is returned by VerifyWebhook when the secret is not a
// webhook signing secret (whsec_...). It is a configuration error, not a bad
// delivery.
var ErrInvalidWebhookSecret = errors.New("photonapi: invalid webhook signing secret")

var webhookReasons = []error{
	standardwebhooks.ErrRequiredHeaders,
	standardwebhooks.ErrInvalidHeaders,
	standardwebhooks.ErrMessageTooOld,
	standardwebhooks.ErrMessageTooNew,
	standardwebhooks.ErrNoMatchingSignature,
}

// VerifyWebhook verifies a webhook delivery's Standard Webhooks signature: one
// of the webhook-signature signatures must be the HMAC-SHA256 of
// "<webhook-id>.<webhook-timestamp>.<payload>" under secret, and
// webhook-timestamp must be within five minutes of the current time. Pass the
// request body exactly as it arrived and the request's Header.
//
// secret is the destination's signing secret (whsec_...). During a rotation
// Photon signs each delivery with the new and the previous secret, so either
// one verifies it.
//
// A delivery that fails verification returns a *WebhookVerificationError; a
// bad secret returns ErrInvalidWebhookSecret.
func VerifyWebhook(payload []byte, header http.Header, secret string) (EventEnvelope, error) {
	key, ok := strings.CutPrefix(secret, "whsec_")
	if !ok || key == "" {
		return nil, ErrInvalidWebhookSecret
	}
	verifier, err := standardwebhooks.NewWebhook(key)
	if err != nil {
		return nil, ErrInvalidWebhookSecret
	}
	err = verifier.Verify(payload, header)
	if err == nil {
		envelope, decodeErr := ReadEventEnvelope(payload)
		if decodeErr != nil {
			return nil, decodeErr
		}
		if envelope.ID() != header.Get("webhook-id") {
			return nil, &WebhookVerificationError{reason: "signed webhook ID does not match the event ID"}
		}
		return envelope, nil
	}
	for _, reason := range webhookReasons {
		if errors.Is(err, reason) {
			return nil, &WebhookVerificationError{reason: reason.Error()}
		}
	}
	return nil, &WebhookVerificationError{reason: err.Error()}
}
