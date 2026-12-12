package eventwire

import (
	"encoding/json"
	"fmt"
	"unicode/utf8"
)

// EventEnvelope is routing metadata authenticated by a webhook signature or
// an authenticated socket.
type EventEnvelope interface {
	ID() string
	Type() string
	APIVersion() string
	Source() string
	rawJSON() string
}

type envelope struct {
	id, kind, apiVersion, source, json string
}

func (e envelope) ID() string         { return e.id }
func (e envelope) Type() string       { return e.kind }
func (e envelope) APIVersion() string { return e.apiVersion }
func (e envelope) Source() string     { return e.source }
func (e envelope) rawJSON() string    { return e.json }

type EventDecodeErrorKind string

const (
	EventDecodeMalformed       EventDecodeErrorKind = "malformed"
	EventDecodeVersionMismatch EventDecodeErrorKind = "versionMismatch"
)

type EventDecodeError struct {
	Kind EventDecodeErrorKind
	// Expected and Actual are the two dates when Kind is EventDecodeVersionMismatch.
	Expected string
	Actual   string
	reason   string
}

func (e *EventDecodeError) Error() string {
	if e.Kind == EventDecodeVersionMismatch {
		return fmt.Sprintf("photonapi: expected event API version %s, received %s", e.Expected, e.Actual)
	}
	return "photonapi: " + e.reason
}

func Malformed(reason string) *EventDecodeError {
	return &EventDecodeError{Kind: EventDecodeMalformed, reason: reason}
}

func Read(raw []byte) (EventEnvelope, error) {
	var fields map[string]json.RawMessage
	if !utf8.Valid(raw) || json.Unmarshal(raw, &fields) != nil || fields == nil {
		return nil, Malformed("expected a JSON event object")
	}
	var e envelope
	for name, target := range map[string]*string{"id": &e.id, "type": &e.kind, "apiVersion": &e.apiVersion} {
		if err := json.Unmarshal(fields[name], target); err != nil || *target == "" {
			return nil, Malformed("expected non-empty event id, type, and apiVersion")
		}
	}
	if source, ok := fields["source"]; ok {
		_ = json.Unmarshal(source, &e.source)
	}
	e.json = string(raw)
	return e, nil
}

func Decode[T any](raw string) (T, error) {
	var event T
	var fields struct {
		Data json.RawMessage `json:"data"`
	}
	if json.Unmarshal([]byte(raw), &fields) != nil || len(fields.Data) == 0 || string(fields.Data) == "null" ||
		json.Unmarshal([]byte(raw), &event) != nil {
		return event, Malformed("invalid event payload")
	}
	return event, nil
}

func CheckedJSON(e EventEnvelope, expected string) (string, error) {
	if e == nil {
		return "", Malformed("expected an authenticated event envelope")
	}
	if actual := e.APIVersion(); actual != expected {
		return "", &EventDecodeError{Kind: EventDecodeVersionMismatch, Expected: expected, Actual: actual}
	}
	return e.rawJSON(), nil
}
