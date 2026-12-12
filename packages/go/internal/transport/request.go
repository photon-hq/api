package transport

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"reflect"
	"strconv"
	"strings"
)

type RequestOption func(*RequestConfig)

type RequestConfig struct {
	Header http.Header
	Info   *ResponseInfo
}

// RequestSpec is the generated description of one call.
type RequestSpec struct {
	operationID    string
	method         string
	path           string
	Safe           bool
	Idempotent     bool // the operation declares an Idempotency-Key header
	Accept         string
	Redirect       bool
	NotModified    bool // the operation declares 304 Not Modified
	ResponseStatus *int

	pathValues map[string]string
	query      url.Values
	header     http.Header
	jsonBody   any
	hasJSON    bool
	file       *UploadFile
	metadata   map[string]any
	hasFile    bool
	RawBody    io.Reader
	Length     int64
}

func NewRequestSpec(operationID, method, path string) *RequestSpec {
	return &RequestSpec{
		operationID: operationID, method: method, path: path,
		Accept: "application/json", pathValues: map[string]string{},
		query: url.Values{}, header: http.Header{},
	}
}

func (r *RequestSpec) target(baseURL string) (string, error) {
	path := r.path
	for name, value := range r.pathValues {
		if value == "" {
			return "", fmt.Errorf("photonapi: %s: empty path parameter %q", r.operationID, name)
		}
		// PathEscape leaves dot segments alone, and a proxy or server may
		// normalise them into a different route.
		if value == "." || value == ".." {
			return "", fmt.Errorf("photonapi: %s: invalid path parameter %q: %q", r.operationID, name, value)
		}
		path = strings.ReplaceAll(path, "{"+name+"}", url.PathEscape(value))
	}
	if strings.ContainsAny(path, "{}") {
		return "", fmt.Errorf("photonapi: %s: missing path parameter for %s", r.operationID, r.path)
	}
	if len(r.query) > 0 {
		path += "?" + r.query.Encode()
	}
	return baseURL + path, nil
}

func (r *RequestSpec) SetPath(name string, v any) { r.pathValues[name] = formatValue(v) }

func (r *RequestSpec) SetHeader(name string, v any) {
	if s, ok := formatOptional(v); ok {
		if strings.EqualFold(name, "Idempotency-Key") && s == "" {
			return
		}
		r.header.Set(name, s)
	}
}

func (r *RequestSpec) AddQuery(name string, v any) {
	rv := reflect.ValueOf(v)
	for rv.IsValid() && rv.Kind() == reflect.Pointer {
		if rv.IsNil() {
			return
		}
		rv = rv.Elem()
	}
	if !rv.IsValid() {
		return
	}
	if rv.Kind() == reflect.Slice && rv.Type().Elem().Kind() != reflect.Uint8 {
		for i := range rv.Len() {
			r.query.Add(name, formatValue(rv.Index(i).Interface()))
		}
		return
	}
	r.query.Add(name, formatValue(rv.Interface()))
}

func (r *RequestSpec) SetJSON(body any) { r.jsonBody, r.hasJSON = body, true }

func (r *RequestSpec) SetFile(file *UploadFile, metadata map[string]any) {
	r.file, r.metadata, r.hasFile = file, metadata, true
}

func formatOptional(v any) (string, bool) {
	rv := reflect.ValueOf(v)
	for rv.IsValid() && rv.Kind() == reflect.Pointer {
		if rv.IsNil() {
			return "", false
		}
		rv = rv.Elem()
	}
	if !rv.IsValid() {
		return "", false
	}
	return formatValue(rv.Interface()), true
}

func formatValue(v any) string {
	switch t := v.(type) {
	case string:
		return t
	case float64:
		return strconv.FormatFloat(t, 'f', -1, 64)
	}
	rv := reflect.ValueOf(v)
	if rv.Kind() == reflect.String {
		return rv.String()
	}
	return fmt.Sprint(v)
}
