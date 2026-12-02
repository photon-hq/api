//! Records the compiler version for the User-Agent header, as the AWS SDK for
//! Rust does. When `$RUSTC --version` fails, the header leaves the `rust/`
//! token out instead of failing the build.
use std::{env, process::Command};

fn main() {
    println!("cargo:rerun-if-env-changed=RUSTC");
    let rustc = env::var_os("RUSTC").unwrap_or_else(|| "rustc".into());
    let version = Command::new(rustc)
        .arg("--version")
        .output()
        .ok()
        .filter(|output| output.status.success())
        .and_then(|output| String::from_utf8(output.stdout).ok())
        .and_then(|text| text.split_whitespace().nth(1).map(str::to_owned));
    if let Some(version) = version {
        println!("cargo:rustc-env=PHOTON_RUSTC_VERSION={version}");
    }
}
