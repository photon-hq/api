package photonapi

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"regexp"
	"testing"
	"time"
)

var uuidV4Pattern = regexp.MustCompile("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$")

// A nil RequestOption is skipped: Get(ctx, nil) from a release where the
// method took a params pointer keeps working after the method drops it.
func TestNilRequestOptionIsIgnored(t *testing.T) {
	var probe string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		probe = r.Header.Get("X-Probe")
		w.WriteHeader(http.StatusNoContent)
	}))
	defer server.Close()
	client := NewClient(WithBaseURL(server.URL), WithAPIKey("fixture-key"))
	spec := newSpec("probe", "GET", "/probe")
	if err := client.c.do(context.Background(), spec, nil, []RequestOption{nil, WithRequestHeader("X-Probe", "kept")}); err != nil {
		t.Fatal(err)
	}
	if probe != "kept" {
		t.Fatalf("X-Probe = %q, want the option after the nil one applied", probe)
	}
}

func TestIdempotentSpecAutoGeneratesAndReusesUUIDAcrossRetries(t *testing.T) {
	var seen []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seen = append(seen, r.Header.Get("Idempotency-Key"))
		if len(seen) == 1 || len(seen) == 3 {
			w.Header().Set("Retry-After", "0")
			w.WriteHeader(http.StatusServiceUnavailable)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	defer server.Close()
	client := NewClient(WithBaseURL(server.URL), WithRetryDelay(time.Millisecond, time.Millisecond))

	// Empty Idempotency-Key on an idempotent operation generates a UUIDv4 reused across retries.
	spec1 := newSpec("createOptional", "POST", "/items")
	spec1.idempotent = true
	spec1.setHeader("Idempotency-Key", "")
	if err := client.c.do(context.Background(), spec1, nil, nil); err != nil {
		t.Fatal(err)
	}

	// A second high-level call generates a fresh UUIDv4.
	spec2 := newSpec("createOptional", "POST", "/items")
	spec2.idempotent = true
	spec2.setHeader("Idempotency-Key", "")
	if err := client.c.do(context.Background(), spec2, nil, nil); err != nil {
		t.Fatal(err)
	}

	// Caller-supplied Idempotency-Key is preserved verbatim across retries.
	spec3 := newSpec("createOptional", "POST", "/items")
	spec3.idempotent = true
	spec3.setHeader("Idempotency-Key", "caller-key-1")
	var callerSeen []string
	callerServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		callerSeen = append(callerSeen, r.Header.Get("Idempotency-Key"))
		if len(callerSeen) == 1 {
			w.Header().Set("Retry-After", "0")
			w.WriteHeader(http.StatusTooManyRequests)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	defer callerServer.Close()
	callerClient := NewClient(WithBaseURL(callerServer.URL), WithRetryDelay(time.Millisecond, time.Millisecond))
	if err := callerClient.c.do(context.Background(), spec3, nil, nil); err != nil {
		t.Fatal(err)
	}

	if len(seen) != 4 || !uuidV4Pattern.MatchString(seen[0]) || seen[0] != seen[1] || !uuidV4Pattern.MatchString(seen[2]) || seen[2] != seen[3] || seen[0] == seen[2] {
		t.Fatalf("unexpected generated keys across calls: %v", seen)
	}
	if len(callerSeen) != 2 || callerSeen[0] != "caller-key-1" || callerSeen[1] != "caller-key-1" {
		t.Fatalf("unexpected caller keys: %v", callerSeen)
	}
}

func TestKeylessPutDeleteRetryWhileUnkeyedPostPatchDoNot(t *testing.T) {
	for _, tc := range []struct {
		method string
		status int
	}{
		{"PUT", http.StatusServiceUnavailable},
		{"PUT", http.StatusTooManyRequests},
		{"DELETE", http.StatusServiceUnavailable},
		{"DELETE", http.StatusTooManyRequests},
	} {
		var attempts int
		server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			attempts++
			if got := r.Header.Get("Idempotency-Key"); got != "" {
				t.Errorf("%s sent unexpected Idempotency-Key %q", tc.method, got)
			}
			if attempts == 1 {
				w.Header().Set("Retry-After", "0")
				w.WriteHeader(tc.status)
				return
			}
			w.WriteHeader(http.StatusNoContent)
		}))
		client := NewClient(WithBaseURL(server.URL), WithRetryDelay(time.Millisecond, time.Millisecond))
		spec := newSpec("idempotentMethod", tc.method, "/resource")
		if err := client.c.do(context.Background(), spec, nil, nil); err != nil {
			server.Close()
			t.Fatalf("%s %d failed: %v", tc.method, tc.status, err)
		}
		server.Close()
		if attempts != 2 {
			t.Fatalf("%s %d attempts = %d, want 2", tc.method, tc.status, attempts)
		}
	}

	for _, method := range []string{"POST", "PATCH"} {
		var attempts int
		server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			attempts++
			if got := r.Header.Get("Idempotency-Key"); got != "" {
				t.Errorf("%s sent unexpected Idempotency-Key %q", method, got)
			}
			w.Header().Set("Retry-After", "0")
			w.WriteHeader(http.StatusServiceUnavailable)
		}))
		client := NewClient(WithBaseURL(server.URL), WithRetryDelay(time.Millisecond, time.Millisecond))
		spec := newSpec("unkeyedMutation", method, "/resource")
		if err := client.c.do(context.Background(), spec, nil, nil); err == nil {
			server.Close()
			t.Fatalf("%s unexpectedly succeeded", method)
		}
		server.Close()
		if attempts != 1 {
			t.Fatalf("%s attempts = %d, want 1", method, attempts)
		}
	}
}

func TestKeyed409InProgressRetriesWithTheSameKeyAndErrorsCarryTheKey(t *testing.T) {
	var seen []string
	var replies []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seen = append(seen, r.Header.Get("Idempotency-Key"))
		if len(replies) == 0 {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		code := replies[0]
		replies = replies[1:]
		w.Header().Set("Content-Type", "application/problem+json")
		w.Header().Set("Retry-After", "0")
		w.WriteHeader(http.StatusConflict)
		_, _ = w.Write([]byte(`{"code":"` + code + `"}`))
	}))
	defer server.Close()
	client := NewClient(WithBaseURL(server.URL), WithRetryDelay(time.Millisecond, time.Millisecond))
	keyed := func() *requestSpec {
		spec := newSpec("createItem", "POST", "/items")
		spec.idempotent = true
		spec.setHeader("Idempotency-Key", "key-1")
		return spec
	}

	replies = []string{"IDEMPOTENCY_REQUEST_IN_PROGRESS"}
	if err := client.c.do(context.Background(), keyed(), nil, nil); err != nil {
		t.Fatal(err)
	}
	if len(seen) != 2 || seen[0] != "key-1" || seen[1] != "key-1" {
		t.Fatalf("in-progress retry keys = %v, want the same key twice", seen)
	}

	seen, replies = nil, []string{"IDEMPOTENCY_KEY_REUSED"}
	var apiErr *APIError
	if err := client.c.do(context.Background(), keyed(), nil, nil); !errors.As(err, &apiErr) || apiErr.Code() != "IDEMPOTENCY_KEY_REUSED" || apiErr.IdempotencyKey != "key-1" {
		t.Fatalf("other 409 code: err = %v, want an APIError carrying key-1", err)
	}
	if len(seen) != 1 {
		t.Fatalf("other 409 code sent %d attempts, want 1", len(seen))
	}

	seen, replies = nil, []string{"IDEMPOTENCY_REQUEST_IN_PROGRESS"}
	if err := client.c.do(context.Background(), newSpec("replaceItem", "PUT", "/items/1"), nil, nil); !errors.As(err, &apiErr) || apiErr.IdempotencyKey != "" {
		t.Fatalf("unkeyed 409: err = %v, want an APIError without a key", err)
	}
	if len(seen) != 1 {
		t.Fatalf("unkeyed 409 sent %d attempts, want 1", len(seen))
	}

	server.Close()
	var transportErr *TransportError
	if err := client.c.do(context.Background(), keyed(), nil, nil); !errors.As(err, &transportErr) || transportErr.IdempotencyKey != "key-1" {
		t.Fatalf("network failure: err = %v, want a TransportError carrying key-1", err)
	}
}
