package transport_test

import (
	"context"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"

	"github.com/photon-hq/api/packages/go"
	"github.com/photon-hq/api/packages/go/internal/transport"
)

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
