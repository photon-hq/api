import { createHmac, randomBytes } from "node:crypto";

export const WEBHOOK_SECRET = `whsec_${randomBytes(32).toString("base64")}`;
export const WEBHOOK_PROJECT_ID = "pho_prj_00000000000000000000000001";
const TIMESTAMP = "2026-01-01T00:00:00.000Z";
export const RECEIVED_MESSAGE = {
  id: "pho_msg_00000000000000000000000001", projectId: WEBHOOK_PROJECT_ID, platform: "imessage",
  space: {
    details: {}, id: "pho_spc_00000000000000000000000001", kind: "direct", metadata: {},
    participantIds: ["pho_usr_00000000000000000000000001", "pho_usr_00000000000000000000000002"],
    platform: "imessage", projectId: WEBHOOK_PROJECT_ID,
  },
  sentBy: {
    details: {}, handle: "+14155550124", id: "pho_usr_00000000000000000000000002", kind: "user",
    metadata: {}, platform: "imessage", projectId: WEBHOOK_PROJECT_ID,
  },
  content: { format: "plain", text: "Is my order on its way?", type: "text" }, metadata: {},
  createdAt: TIMESTAMP, updatedAt: TIMESTAMP, deletedAt: null, status: "received",
  timestamps: { receivedAt: TIMESTAMP },
};
const EVENT_ID = "pho_evt_00000000000000000000000001";

export function webhookDeliveries(apiVersion, now = Math.floor(Date.now() / 1000)) {
  const event = {
    id: EVENT_ID, type: "message.received", apiVersion, source: "imessage.photon",
    timestamp: new Date(now * 1000).toISOString(), data: { projectId: WEBHOOK_PROJECT_ID, object: RECEIVED_MESSAGE },
  };
  const key = Buffer.from(WEBHOOK_SECRET.slice("whsec_".length), "base64");
  const signed = (delivery) => {
    const body = JSON.stringify(delivery);
    const signature = createHmac("sha256", key).update(`${EVENT_ID}.${now}.${body}`).digest("base64");
    return {
      body,
      headers: {
        "content-type": "application/json", "webhook-id": EVENT_ID,
        "webhook-timestamp": String(now), "webhook-signature": `v1,${signature}`,
      },
    };
  };
  const valid = signed(event);
  return [
    { ...valid, expectedStatus: 204 },
    { ...valid, body: valid.body.replace("Is my order", "Was my order"), expectedStatus: 400 },
    { ...signed({ ...event, apiVersion: "1900-01-01" }), expectedStatus: 503 },
  ];
}

export const RECEIVER = /^(export const handleDelivery = |def handle_delivery\(|impl Receiver \{|func newReceiver\()/m;
export const RECEIVER_REQUESTS = [
  `GET /v1/projects/${WEBHOOK_PROJECT_ID}/messages/${RECEIVED_MESSAGE.id}`,
  `POST /v1/projects/${WEBHOOK_PROJECT_ID}/spaces/${RECEIVED_MESSAGE.space.id}/read read-${EVENT_ID}`,
];

export const TYPESCRIPT_RECEIVER_MAIN = `
import { pathToFileURL } from "node:url";
const { handleDelivery } = await import(pathToFileURL(process.argv[2]).href);
for (const { body, headers, expectedStatus } of JSON.parse(process.env.DOCS_CHECK_DELIVERIES)) {
  const response = await handleDelivery(new Request("https://receiver.example/webhooks/photon", { method: "POST", headers, body }));
  if (response.status !== expectedStatus) {
    console.error("Expected " + expectedStatus + " for the delivery, received " + response.status);
    process.exit(1);
  }
}
`;

export const PYTHON_RECEIVER = `
handle = namespace.get("handle_delivery")
for delivery in json.loads(os.environ["DOCS_CHECK_DELIVERIES"]) if handle else []:
    status = handle(delivery["body"].encode(), delivery["headers"])
    if status != delivery["expectedStatus"]:
        sys.exit(f"Expected {delivery['expectedStatus']} for the delivery, received {status}")
`;

export const RUST_RECEIVER_MAIN = `
#[tokio::main]
async fn main() {
    let receiver = Receiver::from_env().expect("Receiver::from_env");
    let deliveries: serde_json::Value =
        serde_json::from_str(&std::env::var("DOCS_CHECK_DELIVERIES").unwrap()).unwrap();
    for delivery in deliveries.as_array().unwrap() {
        let mut headers = http::HeaderMap::new();
        for (name, value) in delivery["headers"].as_object().unwrap() {
            headers.insert(
                http::HeaderName::from_bytes(name.as_bytes()).unwrap(),
                http::HeaderValue::from_str(value.as_str().unwrap()).unwrap(),
            );
        }
        let body = delivery["body"].as_str().unwrap().as_bytes();
        let status = receiver.handle(body, &headers).await;
        assert_eq!(u64::from(status), delivery["expectedStatus"].as_u64().unwrap());
    }
}
`;

export const GO_RECEIVER_MAIN = `package main

import (
	"encoding/json"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
)

func main() {
	handler, err := newReceiver()
	if err != nil {
		log.Fatal(err)
	}
	var deliveries []struct {
		Body           string
		Headers        map[string]string
		ExpectedStatus int
	}
	if err := json.Unmarshal([]byte(os.Getenv("DOCS_CHECK_DELIVERIES")), &deliveries); err != nil {
		log.Fatal(err)
	}
	for _, delivery := range deliveries {
		request := httptest.NewRequest(http.MethodPost, "/webhooks/photon", strings.NewReader(delivery.Body))
		for name, value := range delivery.Headers {
			request.Header.Set(name, value)
		}
		recorder := httptest.NewRecorder()
		handler.ServeHTTP(recorder, request)
		if recorder.Code != delivery.ExpectedStatus {
			log.Fatalf("Expected %d for the delivery, received %d", delivery.ExpectedStatus, recorder.Code)
		}
	}
}
`;
