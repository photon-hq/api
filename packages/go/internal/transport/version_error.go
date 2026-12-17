package transport

import (
	"errors"
	"fmt"
	"strings"
)

type APIVersionErrorCode string

const (
	InvalidAPIVersionCode APIVersionErrorCode = "INVALID_API_VERSION"
	RetiredAPIVersionCode APIVersionErrorCode = "RETIRED_API_VERSION"
)

var (
	ErrInvalidAPIVersion = errors.New("photonapi: invalid API version")
	ErrRetiredAPIVersion = errors.New("photonapi: retired API version")
)

type APIVersionErrorOrigin interface {
	apiVersionErrorOrigin()
}

type HTTPAPIVersionErrorOrigin struct {
	APIError
}

func (*HTTPAPIVersionErrorOrigin) apiVersionErrorOrigin() {}

type WebSocketAPIVersionErrorOrigin struct{}

func (*WebSocketAPIVersionErrorOrigin) apiVersionErrorOrigin() {}

type APIVersionError struct {
	Requested         string
	SupportedVersions []string
	Code              APIVersionErrorCode
	Origin            APIVersionErrorOrigin
}

func (e *APIVersionError) Error() string {
	httpError, ok := e.Unwrap().(*APIError)
	if !ok {
		return fmt.Sprintf("photonapi: %s", e.Code)
	}
	var reason string
	switch e.Code {
	case InvalidAPIVersionCode:
		reason = "not supported"
	case RetiredAPIVersionCode:
		reason = "retired"
	default:
		return httpError.Error()
	}
	message := "Photon rejected API version"
	if e.Requested != "" {
		message += " " + e.Requested
	}
	message += " (" + reason + ")."
	if supported := strings.Join(e.SupportedVersions, ", "); supported != "" {
		message += " Supported: " + supported + "."
	}
	return httpError.withRequestContext(message + " Import the client from a supported dated entry point.")
}

func (e *APIVersionError) Unwrap() error {
	if origin, ok := e.Origin.(*HTTPAPIVersionErrorOrigin); ok && origin != nil {
		return &origin.APIError
	}
	return nil
}

func (e *APIVersionError) Is(target error) bool {
	return (target == ErrInvalidAPIVersion && e.Code == InvalidAPIVersionCode) ||
		(target == ErrRetiredAPIVersion && e.Code == RetiredAPIVersionCode)
}
