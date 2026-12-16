package eventwire_test

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"iter"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/coder/websocket"
	photonapi "github.com/photon-hq/api/packages/go"
	"github.com/photon-hq/api/packages/go/internal/eventwire"
	"github.com/photon-hq/api/packages/go/internal/transport"
)

const fixtureVersion = "2098-04-16"

type fixtureEvent struct {
	Data struct {
		Count int `json:"count"`
	} `json:"data"`
}

func parseFixtureEnvelope(envelope photonapi.EventEnvelope) (fixtureEvent, error) {
	raw, err := eventwire.CheckedJSON(envelope, fixtureVersion)
	if err != nil {
		return fixtureEvent{}, err
	}
	return eventwire.Decode[fixtureEvent](raw)
}

func subscribeToPackets(t *testing.T, packets ...string) iter.Seq2[photonapi.EventStreamItem[fixtureEvent], error] {
	t.Helper()
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		conn, err := websocket.Accept(w, r, nil)
		if err != nil {
			t.Errorf("accept WebSocket: %v", err)
			return
		}
		defer conn.CloseNow()
		ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
		defer cancel()
		write := func(packet string) bool {
			if err := conn.Write(ctx, websocket.MessageText, []byte(packet)); err != nil {
				t.Errorf("write packet: %v", err)
				return false
			}
			return true
		}
		expect := func(want string) bool {
			kind, packet, err := conn.Read(ctx)
			if err != nil || kind != websocket.MessageText || string(packet) != want {
				t.Errorf("read packet: got %q, err = %v; want %q", packet, err, want)
				return false
			}
			return true
		}
		if !write(`0{"pingInterval":5000,"pingTimeout":4000}`) || !expect("40") || !write("40") {
			return
		}
		kind, packet, err := conn.Read(ctx)
		body, found := strings.CutPrefix(string(packet), "421")
		var args []json.RawMessage
		var options struct {
			APIVersion string  `json:"apiVersion"`
			StartSeq   *uint64 `json:"startSeq"`
		}
		if err != nil || kind != websocket.MessageText || !found ||
			json.Unmarshal([]byte(body), &args) != nil || len(args) != 2 || string(args[0]) != `"subscribe"` ||
			json.Unmarshal(args[1], &options) != nil || options.APIVersion != fixtureVersion || options.StartSeq == nil || *options.StartSeq != 0 {
			t.Errorf("unexpected subscribe packet %q, err = %v", packet, err)
			return
		}
		for _, packet := range packets {
			if !write(packet) {
				return
			}
		}
	}))
	t.Cleanup(server.Close)
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	t.Cleanup(cancel)
	client := transport.New(transport.Defaults{BaseURL: server.URL, APIVersion: fixtureVersion}, nil)
	return eventwire.Subscribe(ctx, client, photonapi.SubscribeOptions{ProjectID: "fixture"}, fixtureVersion,
		photonapi.ReadEventEnvelope, parseFixtureEnvelope)
}

func acknowledged(start uint64) string {
	return fmt.Sprintf(`431[{"ok":true,"apiVersion":%q,"startSeq":%d}]`, fixtureVersion, start)
}

type streamResult struct {
	item photonapi.EventStreamItem[fixtureEvent]
	err  error
}

func collectStream(t *testing.T, packets ...string) []streamResult {
	t.Helper()
	var results []streamResult
	for item, err := range subscribeToPackets(t, packets...) {
		results = append(results, streamResult{item, err})
	}
	return results
}

func TestSubscribeEventsContinuesAfterUndecodableDeliveries(t *testing.T) {
	const wrongDate = "2099-01-01"
	got := collectStream(t, acknowledged(17),
		`42["delivery",null,{"seq":18}]`,
		fmt.Sprintf(`42["delivery",{"id":"evt_fixture","type":"widget.changed","apiVersion":%q,"data":{"count":"wrong type"}},{"seq":19}]`, fixtureVersion),
		fmt.Sprintf(`42["delivery",{"id":"evt_fixture","type":"widget.changed","apiVersion":%q,"data":{"count":8}},{"seq":20}]`, wrongDate),
		`42["delivery_error",{"code":"new_notice","fatal":false,"retryable":false}]`,
		fmt.Sprintf(`42["delivery",{"id":"evt_fixture","type":"widget.changed","apiVersion":%q,"data":{"count":7}},{"seq":21}]`, fixtureVersion),
		"41",
	)
	if len(got) != 6 {
		t.Fatalf("got %#v; want started, three decode failures, a delivery, and a disconnect", got)
	}
	if start, ok := got[0].item.(photonapi.EventStreamStarted[fixtureEvent]); !ok || got[0].err != nil || start.StartSeq != 17 {
		t.Fatalf("got %#v; want acknowledged start cursor, not the requested zero", got[0])
	}
	for i, want := range []photonapi.EventDecodeErrorKind{
		photonapi.EventDecodeMalformed, photonapi.EventDecodeMalformed, photonapi.EventDecodeVersionMismatch,
	} {
		result := got[i+1]
		item, ok := result.item.(photonapi.EventUndecodable[fixtureEvent])
		var decode *photonapi.EventDecodeError
		if !ok || result.err != nil || item.Seq != uint64(18+i) || !errors.As(item.Err, &decode) || decode.Kind != want {
			t.Fatalf("got %#v; want recoverable %s at seq %d", result, want, 18+i)
		}
		if want == photonapi.EventDecodeVersionMismatch && (decode.Actual != wrongDate || decode.Expected != fixtureVersion) {
			t.Fatalf("wrong mismatch dates: %+v", decode)
		}
	}
	delivery, ok := got[4].item.(photonapi.EventDelivery[fixtureEvent])
	if !ok || got[4].err != nil || delivery.Seq != 21 || delivery.Event.Data.Count != 7 {
		t.Fatalf("got %#v; want a decoded delivery at seq 21", got[4])
	}
	assertStreamFailure(t, got[5], photonapi.EventStreamDisconnected)
}

func TestSubscribeEventsValidatesAckBeforePublishingStarted(t *testing.T) {
	for name, fragment := range map[string]string{
		"missing":    "",
		"null":       `,"startSeq":null`,
		"negative":   `,"startSeq":-1`,
		"fractional": `,"startSeq":1.5`,
		"unsafe":     `,"startSeq":9007199254740992`,
	} {
		t.Run(name, func(t *testing.T) {
			ack := fmt.Sprintf(`431[{"ok":true,"apiVersion":%q%s}]`, fixtureVersion, fragment)
			got := collectStream(t, ack)
			if len(got) != 1 {
				t.Fatalf("got %#v; want only a protocol error", got)
			}
			assertStreamFailure(t, got[0], photonapi.EventStreamProtocol)
		})
	}
	t.Run("wrong date", func(t *testing.T) {
		got := collectStream(t, `431[{"ok":true,"apiVersion":"2099-01-01","startSeq":0}]`)
		if len(got) != 1 {
			t.Fatalf("got %#v; want only a protocol error", got)
		}
		assertStreamFailure(t, got[0], photonapi.EventStreamProtocol)
	})
	t.Run("duplicate", func(t *testing.T) {
		got := collectStream(t, acknowledged(0), acknowledged(0))
		if len(got) != 2 {
			t.Fatalf("got %#v; want exactly one started item followed by a protocol error", got)
		}
		if start, ok := got[0].item.(photonapi.EventStreamStarted[fixtureEvent]); !ok || got[0].err != nil || start.StartSeq != 0 {
			t.Fatalf("got %#v; want a started item with zero cursor", got[0])
		}
		assertStreamFailure(t, got[1], photonapi.EventStreamProtocol)
	})
}

func TestSubscribeEventsRetainsRejectionMetadata(t *testing.T) {
	t.Run("acknowledgement", func(t *testing.T) {
		got := collectStream(t, `431[{"ok":false,"error":{"code":"upstream_unavailable","reason":"api_version_unsupported","retryable":true,"retryAfterMs":5237}}]`)
		if len(got) != 1 {
			t.Fatalf("got %#v; want only a rejection", got)
		}
		err := assertStreamFailure(t, got[0], photonapi.EventStreamRejected)
		if err.Code != "upstream_unavailable" || err.Reason != "api_version_unsupported" ||
			!err.Retryable || err.RetryAfterMS == nil || *err.RetryAfterMS != 5237 {
			t.Fatalf("wrong rejection metadata: %+v", err)
		}
	})
	t.Run("delivery error", func(t *testing.T) {
		got := collectStream(t, acknowledged(0), `42["delivery_error",{"code":"unauthorized","reason":"api_key_revoked","retryable":false}]`)
		if len(got) != 2 {
			t.Fatalf("got %#v; want started and then a rejection", got)
		}
		err := assertStreamFailure(t, got[1], photonapi.EventStreamRejected)
		if err.Code != "unauthorized" || err.Reason != "api_key_revoked" || err.Retryable || err.RetryAfterMS != nil {
			t.Fatalf("wrong rejection metadata: %+v", err)
		}
	})
}

func assertStreamFailure(t *testing.T, got streamResult, kind photonapi.EventStreamErrorKind) *photonapi.EventStreamError {
	t.Helper()
	var failure *photonapi.EventStreamError
	if got.item != nil || !errors.As(got.err, &failure) || failure.Kind != kind {
		t.Fatalf("got %#v; want only a %s stream error", got, kind)
	}
	return failure
}
