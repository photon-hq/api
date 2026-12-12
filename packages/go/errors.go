package photonapi

import "github.com/photon-hq/api/packages/go/internal/transport"

// Problem is an RFC 9457 problem document returned for a failed call. Members
// the SDK does not know are kept in Extensions.
type Problem = transport.Problem

// APIError holds a non-successful HTTP response, including when wrapped by an APIVersionError.
type APIError = transport.APIError

// APIVersionError reports an invalid or retired API date. Its Origin carries the
// transport-specific details. Requested is the date sent by the client.
type APIVersionError = transport.APIVersionError

type APIVersionErrorCode = transport.APIVersionErrorCode
type APIVersionErrorOrigin = transport.APIVersionErrorOrigin
type HTTPAPIVersionErrorOrigin = transport.HTTPAPIVersionErrorOrigin
type WebSocketAPIVersionErrorOrigin = transport.WebSocketAPIVersionErrorOrigin

const (
	InvalidAPIVersionCode = transport.InvalidAPIVersionCode
	RetiredAPIVersionCode = transport.RetiredAPIVersionCode
)

var (
	ErrInvalidAPIVersion = transport.ErrInvalidAPIVersion
	ErrRetiredAPIVersion = transport.ErrRetiredAPIVersion
)

// TransportError wraps a failure to send a request or read its response.
type TransportError = transport.TransportError

// ResponseDecodeError means a 2xx body did not match the expected shape.
type ResponseDecodeError = transport.ResponseDecodeError
