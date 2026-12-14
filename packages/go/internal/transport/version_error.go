package transport

import (
	"errors"
	"fmt"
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
	if httpError := e.Unwrap(); httpError != nil {
		return httpError.Error()
	}
	return fmt.Sprintf("photonapi: %s", e.Code)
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
