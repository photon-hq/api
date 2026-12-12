//! File uploads: the bytes, media type and name of a file, sent as a
//! `multipart/related` body (RFC 2387).

use std::fmt::Write as _;
use std::{collections::BTreeMap, fmt};

use bytes::Bytes;
use serde::Serialize;

/// A file for an upload method, such as `Client::upload_attachment`: its bytes,
/// media type, optional name and optional metadata.
///
/// The method sends it as a `multipart/related` body of two parts: a JSON part
/// that describes the file (`contentType`, `filename` and `metadata` when set,
/// and `sizeBytes`), then the file's bytes. The boundary comes from the file's
/// SHA-256, taken over the JSON part as well when it carries metadata, so a
/// retry with the same `Idempotency-Key` sends the same request.
///
/// ```rust,ignore
/// let file = UploadFile::new(b"Hello from Photon.\n".to_vec(), "text/plain")
///     .filename("hello.txt")
///     .metadata([("orderId", serde_json::json!("1234"))]);
/// let response = client
///     .upload_attachment(
///         project_id,
///         Some(UploadAttachmentParams::default().idempotency_key("upload-hello-1".to_owned())),
///         &file,
///     )
///     .await?;
/// ```
#[derive(Clone)]
pub struct UploadFile {
    data: Bytes,
    content_type: String,
    filename: Option<String>,
    metadata: BTreeMap<String, serde_json::Value>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Metadata<'a> {
    content_type: &'a str,
    #[serde(skip_serializing_if = "Option::is_none")]
    filename: Option<&'a str>,
    #[serde(skip_serializing_if = "Option::is_none")]
    metadata: Option<&'a BTreeMap<String, serde_json::Value>>,
    size_bytes: usize,
}

impl UploadFile {
    /// A file with these bytes and this media type, such as `image/png`.
    #[must_use]
    pub fn new(data: impl Into<Bytes>, content_type: impl Into<String>) -> Self {
        Self {
            data: data.into(),
            content_type: content_type.into(),
            filename: None,
            metadata: BTreeMap::new(),
        }
    }

    /// The file's name, such as `report.pdf`. An empty name is not sent.
    #[must_use]
    pub fn filename(mut self, filename: impl Into<String>) -> Self {
        self.filename = Some(filename.into());
        self
    }

    /// JSON the API stores with the file, such as `[("orderId", json!("1234"))]`
    /// or a `serde_json::Map`. It replaces any metadata set before, and an
    /// empty map sends none.
    #[must_use]
    pub fn metadata<K: Into<String>>(
        mut self,
        metadata: impl IntoIterator<Item = (K, serde_json::Value)>,
    ) -> Self {
        self.metadata = metadata
            .into_iter()
            .map(|(key, value)| (key.into(), value))
            .collect();
        self
    }

    /// The request's Content-Type and its `multipart/related` body. An empty
    /// media type is an error, and so is one with CR or LF, which would add
    /// part headers.
    #[doc(hidden)]
    pub fn multipart_related(&self) -> Result<(String, Bytes), &'static str> {
        if self.content_type.trim().is_empty() {
            return Err("the upload has no content type");
        }
        if self.content_type.contains(['\r', '\n']) {
            return Err("the upload's content type must not contain CR or LF");
        }
        let metadata = serde_json::to_string(&Metadata {
            content_type: &self.content_type,
            filename: self.filename.as_deref().filter(|name| !name.is_empty()),
            metadata: Some(&self.metadata).filter(|metadata| !metadata.is_empty()),
            size_bytes: self.data.len(),
        })
        .expect("upload metadata serializes to JSON");
        let mut digest = hmac_sha256::Hash::new();
        if !self.metadata.is_empty() {
            digest.update(metadata.as_bytes());
        }
        digest.update(&self.data);
        let mut boundary = String::from("photon-");
        for byte in &digest.finalize()[..16] {
            let _ = write!(boundary, "{byte:02x}");
        }
        let head = format!(
            "--{boundary}\r\nContent-Type: application/json\r\n\r\n{metadata}\r\n--{boundary}\r\nContent-Type: {}\r\n\r\n",
            self.content_type
        );
        let tail = format!("\r\n--{boundary}--\r\n");
        let body = [head.as_bytes(), &self.data, tail.as_bytes()].concat();
        Ok((
            format!("multipart/related; boundary={boundary}"),
            Bytes::from(body),
        ))
    }
}

impl fmt::Debug for UploadFile {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("UploadFile")
            .field("content_type", &self.content_type)
            .field("filename", &self.filename)
            .field("metadata", &self.metadata)
            .field("size_bytes", &self.data.len())
            .finish()
    }
}
