package photonapi_test

import (
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"

	"example.com/photon/go"
	"example.com/photon/go/v20260115"
	"example.com/photon/go/v20260815"
)

func TestDatedClientsShareAPIErrors(t *testing.T) {
	const firstDate = "2026-01-15"
	const secondDate = "2026-08-15"
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		versions := r.Header.Values("Photon-Version")
		if len(versions) != 1 {
			t.Errorf("expected one Photon-Version, got %q", versions)
			return
		}
		status, code := http.StatusBadRequest, "INVALID_API_VERSION"
		switch versions[0] {
		case firstDate:
			if r.Header.Get("X-Probe") != "fail" {
				_, _ = w.Write([]byte(`{"id":"probe_1"}`))
				return
			}
			w.Header().Set("Photon-Version", "2026-01-16")
		case secondDate:
			if r.Header.Get("X-Probe") != "fail" {
				_, _ = w.Write([]byte(`{"count":2}`))
				return
			}
			status, code = http.StatusGone, "RETIRED_API_VERSION"
		default:
			t.Errorf("unexpected API date %q", versions[0])
		}
		w.Header().Set("Content-Type", "application/problem+json")
		w.WriteHeader(status)
		fmt.Fprintf(w, `{"type":"https://example.com/problem","title":"API version rejected","status":%d,"code":%q,"supportedVersions":[%q]}`, status, code, secondDate)
	}))
	defer server.Close()

	first := v20260115.NewClient(photonapi.WithBaseURL(server.URL))
	second := v20260815.NewClient(photonapi.WithBaseURL(server.URL))
	if got, err := first.Probes.Get(t.Context()); err != nil || got.ID != "probe_1" {
		t.Fatalf("first date: got %+v, err = %v", got, err)
	}
	if got, err := second.Probes.Get(t.Context()); err != nil || got.Count != 2 {
		t.Fatalf("second date: got %+v, err = %v", got, err)
	}

	fail := photonapi.WithRequestHeader("X-Probe", "fail")
	var firstInfo, secondInfo photonapi.ResponseInfo
	_, firstErr := first.Probes.Get(t.Context(), fail, photonapi.WithResponseInfo(&firstInfo))
	_, secondErr := second.Probes.Get(t.Context(), fail, photonapi.WithResponseInfo(&secondInfo))
	for _, probe := range []struct {
		err     error
		info    photonapi.ResponseInfo
		code    string
		status  int
		version string
	}{
		{firstErr, firstInfo, "INVALID_API_VERSION", http.StatusBadRequest, "2026-01-16"},
		{secondErr, secondInfo, "RETIRED_API_VERSION", http.StatusGone, ""},
	} {
		var failure *photonapi.APIError
		if !errors.As(probe.err, &failure) || failure.Code() != probe.code || failure.StatusCode != probe.status {
			t.Fatalf("got %v, want APIError for %d %s", probe.err, probe.status, probe.code)
		}
		if failure.PhotonVersion != probe.version || probe.info.PhotonVersion != probe.version {
			t.Fatalf("%s: error and response versions = %q and %q, want %q", probe.code, failure.PhotonVersion, probe.info.PhotonVersion, probe.version)
		}
		supported, ok := failure.Problem.Extensions["supportedVersions"].([]any)
		if !ok || len(supported) != 1 || supported[0] != secondDate {
			t.Fatalf("%s: supportedVersions = %#v", probe.code, failure.Problem.Extensions["supportedVersions"])
		}
	}
}
