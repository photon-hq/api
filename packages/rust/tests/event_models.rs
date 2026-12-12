#![cfg(all(feature = "v2026_07_01", feature = "event-models"))]

use photon_ai_api::v2026_07_01::event_models::{
    ImessageMessageContent, ImessageMessageContentVariant0, SpaceBackground, SpaceBackgroundPreset,
};
use serde::Deserialize;
use serde_json::{json, to_value};

#[test]
fn tagged_union_routes_by_literal_and_keeps_additions() {
    let wire = json!({"type": "preset", "preset": "midnight", "futureKey": [1, 2]});
    let event = SpaceBackground::deserialize(&wire).unwrap();
    assert_eq!(to_value(&event).unwrap(), wire);
    let SpaceBackground::SpaceBackgroundPreset(mut preset) = event else {
        panic!("expected the preset variant");
    };
    assert_eq!(preset.preset, "midnight");
    assert_eq!(preset.additional["futureKey"], json!([1, 2]));

    let wrong_tag = json!({"type": "image", "preset": "midnight"});
    assert!(SpaceBackground::deserialize(&wrong_tag).is_err());
    assert!(SpaceBackground::deserialize(json!({"type": "future"})).is_err());
    assert!(
        SpaceBackgroundPreset::deserialize(&wrong_tag)
            .unwrap_err()
            .to_string()
            .contains("expected the constant \"preset\"")
    );
    preset.r#type = "image".into();
    assert!(
        to_value(preset)
            .unwrap_err()
            .to_string()
            .contains("expected the constant \"preset\"")
    );
}

#[test]
fn overlapping_union_keeps_the_typed_and_open_variants() {
    let text = json!({"type": "text", "format": "plain", "text": "Hello", "futureKey": true});
    let parsed = ImessageMessageContent::deserialize(&text).unwrap();
    assert_eq!(to_value(&parsed).unwrap(), text);
    assert!(
        matches!(parsed, ImessageMessageContent::ImessageMessageContentVariant0(content)
            if matches!(*content, ImessageMessageContentVariant0::ImessageTextContent(_)))
    );

    let future = json!({"type": "futureContent", "details": {"added": true}});
    let parsed = ImessageMessageContent::deserialize(&future).unwrap();
    assert_eq!(to_value(&parsed).unwrap(), future);
    assert!(
        matches!(parsed, ImessageMessageContent::ImessageMessageContentVariant1(content)
            if content.r#type == "futureContent" && content.additional["details"] == future["details"])
    );
}
