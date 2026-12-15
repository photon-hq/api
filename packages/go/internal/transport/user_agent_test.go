package transport_test

// The User-Agent header, tested on a hand-built request so no operation of
// the contract is involved.

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os"
	"regexp"
	"runtime"
	"strings"
	"testing"

	"github.com/photon-hq/api/packages/go"
	"github.com/photon-hq/api/packages/go/internal/transport"
)

func sentUserAgent(t *testing.T, opts []photonapi.Option, requestOpts ...photonapi.RequestOption) string {
	t.Helper()
	var sent []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		sent = r.Header.Values("User-Agent")
		w.WriteHeader(http.StatusNoContent)
	}))
	defer server.Close()
	client := newTestClient(append([]photonapi.Option{photonapi.WithBaseURL(server.URL)}, opts...)...)
	if err := client.Do(context.Background(), transport.NewRequestSpec("userAgentFixture", "GET", "/fixture"), nil, requestOpts); err != nil {
		t.Fatal(err)
	}
	if len(sent) != 1 {
		t.Fatalf("User-Agent values = %q", sent)
	}
	return sent[0]
}

func TestUserAgentNamesTheClientPlatformAndGo(t *testing.T) {
	want := "photon-api-go/" + photonapi.SDKVersion + " (" + runtime.GOOS + "; " + runtime.GOARCH + ") go/" + strings.TrimPrefix(runtime.Version(), "go")
	if got := sentUserAgent(t, nil); got != want {
		t.Fatalf("sent User-Agent = %q, want %q", got, want)
	}
}

func TestUserAgentVersionIsTheReleaseVersion(t *testing.T) {
	source, err := os.ReadFile("../../version.go")
	if err != nil {
		t.Fatal(err)
	}
	marked := regexp.MustCompile(`(?m)^const SDKVersion = "(\d+\.\d+\.\d+)" // x-release-please-version$`).FindSubmatch(source)
	if marked == nil || string(marked[1]) != photonapi.SDKVersion {
		t.Fatalf("version.go must carry the release-please marker on the version constant: %s", source)
	}
	if got := sentUserAgent(t, nil); !strings.HasPrefix(got, "photon-api-go/"+photonapi.SDKVersion+" (") {
		t.Fatalf("User-Agent = %q", got)
	}
}

func TestWithUserAgentPutsTheProductInFront(t *testing.T) {
	sdk := sentUserAgent(t, nil)
	if got := sentUserAgent(t, []photonapi.Option{photonapi.WithUserAgent("myapp/1.2.3")}); got != "myapp/1.2.3 "+sdk {
		t.Fatalf("User-Agent = %q", got)
	}
	if got := sentUserAgent(t, []photonapi.Option{photonapi.WithUserAgent(" myapp/1.2.3 ")}); got != "myapp/1.2.3 "+sdk {
		t.Fatalf("User-Agent = %q", got)
	}
	for _, blank := range []string{"", "   "} {
		if got := sentUserAgent(t, []photonapi.Option{photonapi.WithUserAgent(blank)}); got != sdk {
			t.Fatalf("blank product %q: User-Agent = %q", blank, got)
		}
	}
}

func TestAnExplicitUserAgentReplacesTheWholeValue(t *testing.T) {
	product := photonapi.WithUserAgent("myapp/1.2.3")
	provider := photonapi.WithHeaderProvider(func(context.Context) (http.Header, error) {
		return http.Header{"user-agent": {"custom/9.9"}}, nil
	})
	cases := map[string]struct {
		opts        []photonapi.Option
		requestOpts []photonapi.RequestOption
	}{
		"photonapi.WithHeader":         {opts: []photonapi.Option{product, photonapi.WithHeader("User-Agent", "custom/9.9")}},
		"photonapi.WithHeaderProvider": {opts: []photonapi.Option{product, provider}},
		"photonapi.WithRequestHeader":  {opts: []photonapi.Option{product}, requestOpts: []photonapi.RequestOption{photonapi.WithRequestHeader("User-Agent", "custom/9.9")}},
	}
	for name, tc := range cases {
		if got := sentUserAgent(t, tc.opts, tc.requestOpts...); got != "custom/9.9" {
			t.Errorf("%s: User-Agent = %q", name, got)
		}
	}
}
