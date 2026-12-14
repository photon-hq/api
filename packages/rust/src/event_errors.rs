use std::{error::Error, fmt, time::Duration};

use crate::{ApiVersionError, WebhookVerificationError};

#[derive(Debug)]
#[non_exhaustive]
pub enum EventDecodeError {
    Malformed(&'static str),
    VersionMismatch { expected: String, actual: String },
}

impl fmt::Display for EventDecodeError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Malformed(message) => f.write_str(message),
            Self::VersionMismatch { expected, actual } => {
                write!(
                    f,
                    "expected event API version {expected}, received {actual}"
                )
            }
        }
    }
}

impl Error for EventDecodeError {}

#[derive(Debug)]
#[non_exhaustive]
pub enum WebhookError {
    Verification(WebhookVerificationError),
    Decode(EventDecodeError),
}

impl From<EventDecodeError> for WebhookError {
    fn from(error: EventDecodeError) -> Self {
        Self::Decode(error)
    }
}

impl fmt::Display for WebhookError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Verification(error) => fmt::Display::fmt(error, f),
            Self::Decode(error) => fmt::Display::fmt(error, f),
        }
    }
}

impl Error for WebhookError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        Some(match self {
            Self::Verification(error) => error,
            Self::Decode(error) => error,
        })
    }
}

#[derive(Debug)]
#[non_exhaustive]
pub enum EventStreamError {
    ConnectFailed,
    Timeout,
    Disconnected,
    Protocol(&'static str),
    QueueFull,
    #[non_exhaustive]
    Rejected {
        code: String,
        retryable: bool,
        retry_after: Option<Duration>,
        reason: Option<String>,
    },
    ApiVersion(Box<ApiVersionError>),
}

impl fmt::Display for EventStreamError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::ConnectFailed => f.write_str("could not connect to the event stream"),
            Self::Timeout => f.write_str("event stream timed out"),
            Self::Disconnected => f.write_str("event stream disconnected"),
            Self::Protocol(message) => f.write_str(message),
            Self::QueueFull => f.write_str("event receive queue is full"),
            Self::Rejected { code, .. } => write!(f, "event stream rejected: {code}"),
            Self::ApiVersion(error) => fmt::Display::fmt(error, f),
        }
    }
}

impl Error for EventStreamError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            Self::ApiVersion(error) => Some(error.as_ref()),
            _ => None,
        }
    }
}
