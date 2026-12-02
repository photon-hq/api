package photonapi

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
)

func sentUserAgent(t *testing.T, opts []Option, requestOpts ...RequestOption) string {
	t.Helper()
	var sent []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		sent = r.Header.Values("User-Agent")
		w.WriteHeader(http.StatusNoContent)
	}))
	defer server.Close()
	client := NewClient(append([]Option{WithBaseURL(server.URL)}, opts...)...)
	if err := client.c.do(context.Background(), newSpec("userAgentFixture", "GET", "/fixture"), nil, requestOpts); err != nil {
		t.Fatal(err)
	}
	if len(sent) != 1 {
		t.Fatalf("User-Agent values = %q", sent)
	}
	return sent[0]
}

func TestUserAgentNamesTheClientPlatformAndGo(t *testing.T) {
	want := "photon-api-go/" + version + " (" + runtime.GOOS + "; " + runtime.GOARCH + ") go/" + strings.TrimPrefix(runtime.Version(), "go")
	if got := userAgentHeader(""); got != want {
		t.Fatalf("User-Agent = %q, want %q", got, want)
	}
	if got := sentUserAgent(t, nil); got != want {
		t.Fatalf("sent User-Agent = %q, want %q", got, want)
	}
}

func TestUserAgentVersionIsTheReleaseVersion(t *testing.T) {
	source, err := os.ReadFile("version.go")
	if err != nil {
		t.Fatal(err)
	}
	marked := regexp.MustCompile(`(?m)^const version = "(\d+\.\d+\.\d+)" // x-release-please-version$`).FindSubmatch(source)
	if marked == nil || string(marked[1]) != version {
		t.Fatalf("version.go must carry the release-please marker on the version constant: %s", source)
	}
	if !strings.HasPrefix(userAgentHeader(""), "photon-api-go/"+version+" (") {
		t.Fatalf("User-Agent = %q", userAgentHeader(""))
	}
}

func TestWithUserAgentPutsTheProductInFront(t *testing.T) {
	sdk := userAgentHeader("")
	if got := sentUserAgent(t, []Option{WithUserAgent("myapp/1.2.3")}); got != "myapp/1.2.3 "+sdk {
		t.Fatalf("User-Agent = %q", got)
	}
	if got := sentUserAgent(t, []Option{WithUserAgent(" myapp/1.2.3 ")}); got != "myapp/1.2.3 "+sdk {
		t.Fatalf("User-Agent = %q", got)
	}
	for _, blank := range []string{"", "   "} {
		if got := sentUserAgent(t, []Option{WithUserAgent(blank)}); got != sdk {
			t.Fatalf("blank product %q: User-Agent = %q", blank, got)
		}
	}
}

func TestAnExplicitUserAgentReplacesTheWholeValue(t *testing.T) {
	product := WithUserAgent("myapp/1.2.3")
	provider := WithHeaderProvider(func(context.Context) (http.Header, error) {
		return http.Header{"user-agent": {"custom/9.9"}}, nil
	})
	cases := map[string]struct {
		opts        []Option
		requestOpts []RequestOption
	}{
		"WithHeader":         {opts: []Option{product, WithHeader("User-Agent", "custom/9.9")}},
		"WithHeaderProvider": {opts: []Option{product, provider}},
		"WithRequestHeader":  {opts: []Option{product}, requestOpts: []RequestOption{WithRequestHeader("User-Agent", "custom/9.9")}},
	}
	for name, tc := range cases {
		if got := sentUserAgent(t, tc.opts, tc.requestOpts...); got != "custom/9.9" {
			t.Errorf("%s: User-Agent = %q", name, got)
		}
	}
}
