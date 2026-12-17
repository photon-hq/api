package transport_test

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"

	"github.com/photon-hq/api/packages/go"
	"github.com/photon-hq/api/packages/go/internal/transport"
)

func TestAPIVersionErrorMessage(t *testing.T) {
	for _, tc := range []struct {
		status int
		code   string
		reason string
	}{
		{400, "INVALID_API_VERSION", "not supported"},
		{410, "RETIRED_API_VERSION", "retired"},
	} {
		t.Run(tc.reason, func(t *testing.T) {
			for _, response := range []struct {
				fields, headerID, supported, suffix string
			}{
				{
					fields:    `,"supportedVersions":["2027-01-15","2027-06-01"],"requestId":"req-123"`,
					supported: " Supported: 2027-01-15, 2027-06-01.",
					suffix:    " (request req-123)",
				},
				{fields: `,"requestId":"req-123"`, headerID: "req-456", suffix: " (request req-456)"},
				{},
			} {
				body := fmt.Sprintf(`{"code":%q,"detail":"The version must match a catalog entry exactly."%s}`, tc.code, response.fields)
				server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					w.Header().Set("Content-Type", "application/problem+json")
					if response.headerID != "" {
						w.Header().Set("X-Request-ID", response.headerID)
					}
					w.WriteHeader(tc.status)
					fmt.Fprint(w, body)
				}))
				defer server.Close()
				client := newTestClient(photonapi.WithBaseURL(server.URL))
				spec := transport.NewRequestSpec("fixture", http.MethodGet, "/fixture")
				err := client.Do(t.Context(), spec, nil, nil)
				var version *photonapi.APIVersionError
				var api *photonapi.APIError
				if !errors.As(err, &version) || !errors.As(err, &api) {
					t.Fatalf("expected a version error wrapping an API error, got %v", err)
				}
				want := "photonapi: fixture: Photon rejected API version " + testAPIVersion + " (" + tc.reason + ")."
				want += response.supported + " Import the client from a supported dated entry point." + response.suffix
				if err.Error() != want {
					t.Errorf("got %q, want %q", err, want)
				}
				if api.StatusCode != tc.status || api.Code() != tc.code || string(api.Body) != body {
					t.Errorf("unexpected wrapped error: %v", api)
				}
			}
		})
	}
}

func TestPhotonVersionWinsOverCallerHeadersOnRetriesAndRedirects(t *testing.T) {
	var calls atomic.Int32
	const servedVersion = "2026-07-02"
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if versions := r.Header.Values("Photon-Version"); len(versions) != 1 || versions[0] != testAPIVersion {
			t.Errorf("sent Photon-Version = %q, want [%q]", versions, testAPIVersion)
		}
		switch calls.Add(1) {
		case 1:
			w.Header().Set("Retry-After", "0")
			w.WriteHeader(http.StatusServiceUnavailable)
		case 2:
			http.Redirect(w, r, "/redirected", http.StatusFound)
		default:
			w.Header().Set("Photon-Version", servedVersion)
			w.WriteHeader(http.StatusNoContent)
		}
	}))
	defer server.Close()

	httpClient := server.Client()
	httpClient.CheckRedirect = func(req *http.Request, _ []*http.Request) error {
		req.Header["phOtOn-VeRsIoN"] = []string{"redirect override"}
		return nil
	}
	client := newTestClient(
		photonapi.WithBaseURL(server.URL),
		photonapi.WithHTTPClient(httpClient),
		photonapi.WithHeader("photon-version", "client override"),
		photonapi.WithHeaderProvider(func(context.Context) (http.Header, error) {
			return http.Header{"photon-version": {"one", "two"}, "PHOTON-VERSION": {"three"}}, nil
		}),
	)
	spec := transport.NewRequestSpec("pinned", http.MethodGet, "/pinned")
	spec.SetHeader("PHOTON-version", "operation override")
	var info photonapi.ResponseInfo
	err := client.Do(t.Context(), spec, nil, []photonapi.RequestOption{
		photonapi.WithRequestHeader("pHOToN-veRsIoN", "per-call override"),
		photonapi.WithResponseInfo(&info),
	})
	if err != nil || calls.Load() != 3 {
		t.Fatalf("call = %v, attempts = %d, want a retry and redirect", err, calls.Load())
	}
	if info.PhotonVersion != servedVersion || info.StatusCode != http.StatusNoContent {
		t.Fatalf("response info = %+v, want HTTP 204 at %s", info, servedVersion)
	}
}
