package transport

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// The body every Photon SDK sends for hello.txt, byte for byte.
const (
	vectorBoundary = "photon-b1fa3222fa4bbf605b6f1b976ffac84b"
	vectorBody     = "--photon-b1fa3222fa4bbf605b6f1b976ffac84b\r\nContent-Type: application/json\r\n\r\n" +
		`{"contentType":"text/plain","filename":"hello.txt","sizeBytes":19}` +
		"\r\n--photon-b1fa3222fa4bbf605b6f1b976ffac84b\r\nContent-Type: text/plain\r\n\r\n" +
		"Hello from Photon.\n" +
		"\r\n--photon-b1fa3222fa4bbf605b6f1b976ffac84b--\r\n"
	vectorSHA256 = "9ff17b4c4556543632ab2ceaa2749f2539ae82c87ed2e3577ed7fcb385d0acd3"
)

// The body every Photon SDK sends for hello.txt with metadata: the boundary
// comes from the JSON part and the file.
const (
	metadataBoundary = "photon-ad7a8c0af33b7d0345ad4479626d46e1"
	metadataBody     = "--photon-ad7a8c0af33b7d0345ad4479626d46e1\r\nContent-Type: application/json\r\n\r\n" +
		`{"contentType":"text/plain","filename":"hello.txt","metadata":{"orderId":"A-1234","pages":2,"tags":["invoice","résumé"]},"sizeBytes":19}` +
		"\r\n--photon-ad7a8c0af33b7d0345ad4479626d46e1\r\nContent-Type: text/plain\r\n\r\n" +
		"Hello from Photon.\n" +
		"\r\n--photon-ad7a8c0af33b7d0345ad4479626d46e1--\r\n"
)

func vectorFile() *UploadFile {
	return &UploadFile{Data: []byte("Hello from Photon.\n"), ContentType: "text/plain", Filename: "hello.txt"}
}

func vectorMetadata() map[string]any {
	return map[string]any{"orderId": "A-1234", "pages": 2, "tags": []any{"invoice", "résumé"}}
}

func TestUploadFileEncodesTheSharedVector(t *testing.T) {
	body, contentType, err := vectorFile().encode(nil)
	if err != nil {
		t.Fatal(err)
	}
	sum := sha256.Sum256(body)
	if string(body) != vectorBody || len(body) != 282 || hex.EncodeToString(sum[:]) != vectorSHA256 {
		t.Fatalf("body = %q (%d bytes)", body, len(body))
	}
	if contentType != "multipart/related; boundary="+vectorBoundary {
		t.Fatalf("content type = %q", contentType)
	}
	empty, emptyContentType, err := vectorFile().encode(map[string]any{})
	if err != nil || string(empty) != vectorBody || emptyContentType != contentType {
		t.Fatalf("empty metadata: body = %q, content type = %q, err = %v", empty, emptyContentType, err)
	}
}

func TestUploadFileEncodesTheMetadataVector(t *testing.T) {
	body, contentType, err := vectorFile().encode(vectorMetadata())
	if err != nil {
		t.Fatal(err)
	}
	if string(body) != metadataBody || len(body) != 354 {
		t.Fatalf("body = %q (%d bytes)", body, len(body))
	}
	if contentType != "multipart/related; boundary="+metadataBoundary {
		t.Fatalf("content type = %q", contentType)
	}
}

func TestUploadFileMetadata(t *testing.T) {
	for name, tc := range map[string]struct {
		file UploadFile
		want string
	}{
		"no filename":      {UploadFile{Data: []byte("x"), ContentType: "text/plain"}, `{"contentType":"text/plain","sizeBytes":1}`},
		"no HTML escaping": {UploadFile{ContentType: "text/html", Filename: "<a>&b.html"}, `{"contentType":"text/html","filename":"<a>&b.html","sizeBytes":0}`},
	} {
		body, _, err := tc.file.encode(nil)
		if err != nil {
			t.Fatalf("%s: %v", name, err)
		}
		_, rest, _ := strings.Cut(string(body), "\r\n\r\n")
		if metadata, _, _ := strings.Cut(rest, "\r\n"); metadata != tc.want {
			t.Errorf("%s: metadata = %s, want %s", name, metadata, tc.want)
		}
	}
}

// A retry, and a new call with the same Idempotency-Key, file and metadata,
// send the same request: the body is built once per call and its boundary
// comes from the file, and from the JSON part when it carries metadata.
func TestUploadRetrySendsTheSameRequest(t *testing.T) {
	for name, tc := range map[string]struct {
		metadata          map[string]any
		body, contentType string
	}{
		"without metadata": {nil, vectorBody, "multipart/related; boundary=" + vectorBoundary},
		"with metadata":    {vectorMetadata(), metadataBody, "multipart/related; boundary=" + metadataBoundary},
	} {
		t.Run(name, func(t *testing.T) { testUploadRetry(t, tc.metadata, tc.body, tc.contentType) })
	}
}

func testUploadRetry(t *testing.T, metadata map[string]any, body, contentType string) {
	type sent struct {
		body, contentType, key string
		length                 int64
		chunked                bool
	}
	var requests []sent
	statuses := []int{http.StatusServiceUnavailable, http.StatusCreated, http.StatusOK}
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		requests = append(requests, sent{string(raw), r.Header.Get("Content-Type"), r.Header.Get("Idempotency-Key"), r.ContentLength, len(r.TransferEncoding) > 0})
		w.Header().Set("Retry-After", "0")
		w.WriteHeader(statuses[min(len(requests), len(statuses))-1])
	}))
	defer server.Close()
	client := New(Defaults{BaseURL: server.URL, APIVersion: "2026-07-01"}, nil)
	for range 2 {
		spec := NewRequestSpec("uploadThing", "POST", "/things")
		spec.Idempotent = true
		spec.SetHeader("idempotency-key", "upload-1")
		spec.SetFile(vectorFile(), metadata)
		if err := client.Do(context.Background(), spec, nil, nil); err != nil {
			t.Fatal(err)
		}
	}
	want := sent{body, contentType, "upload-1", int64(len(body)), false}
	if len(requests) != 3 {
		t.Fatalf("requests = %d, want 3", len(requests))
	}
	for i, got := range requests {
		if got != want {
			t.Errorf("request %d = %+v, want %+v", i+1, got, want)
		}
	}
}

func TestUploadRejectsMissingFileContentTypeAndLineBreaks(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { t.Error("request sent") }))
	defer server.Close()
	client := New(Defaults{BaseURL: server.URL, APIVersion: "2026-07-01"}, nil)
	for name, file := range map[string]*UploadFile{
		"nil":             nil,
		"no content type": {Data: []byte("x")},
		"blank":           {Data: []byte("x"), ContentType: " "},
		"CR":              {Data: []byte("x"), ContentType: "text/plain\r"},
		"LF":              {Data: []byte("x"), ContentType: "text/plain\nX-Injected: 1"},
	} {
		spec := NewRequestSpec("uploadThing", "POST", "/things")
		spec.SetFile(file, nil)
		if err := client.Do(context.Background(), spec, nil, nil); err == nil || !strings.Contains(err.Error(), "uploadThing") {
			t.Errorf("%s: err = %v, want an error naming the operation", name, err)
		}
	}
}
