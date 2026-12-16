package tests

import (
	"errors"
	"testing"

	photonapi "github.com/photon-hq/api/packages/go"
	dated "github.com/photon-hq/api/packages/go/v20260701"
	"github.com/photon-hq/api/packages/go/v20260701/eventmodels"
)

func TestReadEventEnvelopeRejectsMalformedInput(t *testing.T) {
	for _, payload := range []string{
		`{`, `null`, `[]`,
		`{"type":"future.event","apiVersion":"2026-07-01"}`,
		`{"id":"evt_1","apiVersion":"2026-07-01"}`,
		`{"id":"evt_1","type":"future.event"}`,
	} {
		_, err := photonapi.ReadEventEnvelope([]byte(payload))
		var decode *photonapi.EventDecodeError
		if !errors.As(err, &decode) || decode.Kind != photonapi.EventDecodeMalformed {
			t.Errorf("expected malformed for %s, got %v", payload, err)
		}
	}
}

func TestOnlyDatedParserRejectsAnotherDate(t *testing.T) {
	envelope, err := photonapi.ReadEventEnvelope([]byte(`{"id":"evt_1","type":"future.event","apiVersion":"2099-01-01"}`))
	if err != nil {
		t.Fatal(err)
	}
	_, err = dated.ParseWebhookEnvelope(envelope)
	var decode *photonapi.EventDecodeError
	if !errors.As(err, &decode) || decode.Kind != photonapi.EventDecodeVersionMismatch ||
		decode.Expected != dated.APIVersion || decode.Actual != "2099-01-01" {
		t.Fatalf("expected version mismatch, got %v", err)
	}
}

func TestReadEventEnvelopeRetainsUnknownPayload(t *testing.T) {
	const payload = `{"id":"evt_1","type":"future.event","apiVersion":"2026-07-01","data":{"count":7}}`
	envelope, err := photonapi.ReadEventEnvelope([]byte(payload))
	if err != nil {
		t.Fatal(err)
	}
	event, err := dated.ParseWebhookEnvelope(envelope)
	if err != nil {
		t.Fatal(err)
	}
	unknown, ok := event.(eventmodels.UnknownEvent)
	if !ok || string(unknown.Raw) != payload {
		t.Fatalf("expected an unknown event with its original JSON, got %#v", event)
	}
}
