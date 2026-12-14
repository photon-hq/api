package transport

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"strings"
)

const errorBodyCap = 64 * 1024

// ResponseInfo describes the HTTP response of a call.
type ResponseInfo struct {
	StatusCode int
	Header     http.Header
	RequestID  string
	// PhotonVersion is the response's Photon-Version header, or empty if absent.
	PhotonVersion string
	// Replayed reports an Idempotent-Replayed response.
	Replayed bool
}

// BinaryResponse is a raw response body. The caller must close Body.
type BinaryResponse struct {
	ContentType        string
	ContentDisposition string
	Body               io.ReadCloser
}

// Redirect is a 3xx response the client does not follow, such as the start of
// a browser sign-in.
type Redirect struct {
	StatusCode int
	Location   string
}

func finish(spec *RequestSpec, resp *http.Response, out any, info *ResponseInfo, idempotencyKey, requestedVersion string) error {
	requestID := resp.Header.Get("X-Request-ID")
	version := resp.Header.Get(photonVersionHeader)
	if info != nil {
		*info = ResponseInfo{
			StatusCode:    resp.StatusCode,
			Header:        resp.Header.Clone(),
			RequestID:     requestID,
			PhotonVersion: version,
			Replayed:      strings.EqualFold(resp.Header.Get("Idempotent-Replayed"), "true"),
		}
	}

	// A 304 the operation does not declare is an error, as in the other clients.
	undeclared304 := resp.StatusCode == http.StatusNotModified && !spec.NotModified
	if redirect, ok := out.(*Redirect); ok && resp.StatusCode >= 300 && resp.StatusCode < 400 && !undeclared304 {
		resp.Body.Close()
		*redirect = Redirect{StatusCode: resp.StatusCode, Location: resp.Header.Get("Location")}
		return nil
	}

	// A conditional request that hits the cache is a success with no body when
	// the operation declares 304; ResponseInfo carries the status.
	if resp.StatusCode == http.StatusNotModified && spec.NotModified {
		resp.Body.Close()
		return nil
	}

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		defer resp.Body.Close()
		raw, _ := io.ReadAll(io.LimitReader(resp.Body, errorBodyCap))
		return newAPIError(spec.operationID, resp, raw, idempotencyKey, requestedVersion)
	}

	if binary, ok := out.(*BinaryResponse); ok {
		*binary = BinaryResponse{
			ContentType:        resp.Header.Get("Content-Type"),
			ContentDisposition: resp.Header.Get("Content-Disposition"),
			Body:               resp.Body,
		}
		return nil
	}

	defer resp.Body.Close()
	raw, err := io.ReadAll(resp.Body)
	if err != nil {
		return &TransportError{OperationID: spec.operationID, IdempotencyKey: idempotencyKey, PhotonVersion: version, Err: err}
	}
	if out == nil || resp.StatusCode == http.StatusNoContent || len(bytes.TrimSpace(raw)) == 0 {
		return nil
	}
	if err := json.Unmarshal(raw, out); err != nil {
		return &ResponseDecodeError{
			OperationID: spec.operationID, StatusCode: resp.StatusCode,
			Body: raw, RequestID: requestID, PhotonVersion: version, Err: err,
		}
	}
	// A response union of a multi-status operation keeps the status that
	// produced its body, so its decoders can refuse the wrong schema.
	if spec.ResponseStatus != nil {
		*spec.ResponseStatus = resp.StatusCode
	}
	return nil
}
