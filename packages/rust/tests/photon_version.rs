// Requires operations: listBillingPlans
#![allow(deprecated)]

mod support;

use std::time::Duration;

use photon_ai_api::RequestOptions;
use reqwest::header::{HeaderMap, HeaderValue};
use support::dated::{API_VERSION, Client, PhotonClientBuilder};
use tokio::{
    io::{AsyncBufReadExt, AsyncWriteExt, BufReader},
    net::TcpListener,
    time::timeout,
};

async fn assert_pinned_version(build: impl FnOnce(&str) -> Client) {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let base_url = format!("http://{}", listener.local_addr().unwrap());
    let client = build(&base_url);

    let capture = async {
        let (stream, _) = listener.accept().await.unwrap();
        let mut stream = BufReader::new(stream);
        let mut versions = Vec::new();
        let mut line = String::new();
        loop {
            line.clear();
            assert_ne!(stream.read_line(&mut line).await.unwrap(), 0);
            if line == "\r\n" {
                break;
            }
            if let Some((name, value)) = line.split_once(':')
                && name.eq_ignore_ascii_case("Photon-Version")
            {
                versions.push(value.trim().to_owned());
            }
        }
        let body = r#"{"plans":[]}"#;
        let response = format!(
            "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
            body.len()
        );
        stream.write_all(response.as_bytes()).await.unwrap();
        versions
    };
    let (result, versions) = timeout(Duration::from_secs(10), async {
        tokio::join!(client.list_billing_plans(None), capture)
    })
    .await
    .unwrap();
    result.unwrap();
    assert_eq!(versions, [API_VERSION]);
}

fn client_with_version_default() -> reqwest::Client {
    let mut headers = HeaderMap::new();
    headers.insert("pHoToN-VeRsIoN", HeaderValue::from_static("2000-01-01"));
    reqwest::Client::builder()
        .default_headers(headers)
        .build()
        .unwrap()
}

fn request_version_override() -> RequestOptions {
    RequestOptions::new().header("PHOTON-VERSION", HeaderValue::from_static("2001-01-01"))
}

#[tokio::test]
async fn builder_with_sdk_default_client_pins_version() {
    assert_pinned_version(|base_url| {
        PhotonClientBuilder::new()
            .base_url(base_url)
            .build()
            .unwrap()
    })
    .await;
}

#[tokio::test]
async fn builder_with_plain_supplied_client_pins_version() {
    assert_pinned_version(|base_url| {
        PhotonClientBuilder::new()
            .base_url(base_url)
            .reqwest_client(reqwest::Client::new())
            .build()
            .unwrap()
    })
    .await;
}

#[tokio::test]
async fn builder_replaces_supplied_client_version_default() {
    assert_pinned_version(|base_url| {
        PhotonClientBuilder::new()
            .base_url(base_url)
            .reqwest_client(client_with_version_default())
            .build()
            .unwrap()
    })
    .await;
}

#[tokio::test]
async fn builder_replaces_per_request_version_override() {
    assert_pinned_version(|base_url| {
        PhotonClientBuilder::new()
            .base_url(base_url)
            .reqwest_client(client_with_version_default())
            .build()
            .unwrap()
            .with_request_options(request_version_override())
    })
    .await;
}

#[tokio::test]
async fn direct_client_replaces_per_request_version_override() {
    assert_pinned_version(|base_url| {
        Client::with_client(client_with_version_default(), base_url)
            .unwrap()
            .with_request_options(request_version_override())
    })
    .await;
}
