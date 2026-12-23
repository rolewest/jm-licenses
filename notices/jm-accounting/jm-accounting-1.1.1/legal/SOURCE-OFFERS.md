# Source information and offers — Books 1.1.1

This file covers third-party components distributed with Books 1.1.1. It does not offer or disclose Books or JM proprietary source code.

The exact corresponding source materials for this release are provided in the project licence repository:
<https://github.com/rolewest/jm-licenses>

Release tag for this distribution: `jm-accounting-1.1.1`. Source-kit assets are attached to their own immutable source tags below; no asset is overwritten for a later release.

- **@napi-rs/canvas 1.0.11 — MPL-2.0 crate closure** — MPL-2.0 (file-level source). Asset: [`napi-rs-canvas-1.0.11-mpl-source.tar.gz`](https://github.com/rolewest/jm-licenses/releases/download/src-canvas-1.0.11-r1/napi-rs-canvas-1.0.11-mpl-source.tar.gz) (tag `src-canvas-1.0.11-r1`). Measured asset: 112,316 bytes, SHA-256 `54dc43fbb74db77413ae14a3551db94281c4733b0b9331a637dc7283bd5055c8`. Exact unmodified .crate source for the four MPL-2.0 crates in the Canvas 1.0.11 closure, per-file SHA-256 inventory, upstream tag Cargo.lock, canonical MPL-2.0 and upstream Canvas licence. No JM source and no relinking is required.
- **@napi-rs/canvas 1.2.1 — MPL-2.0 crate closure** — MPL-2.0 (file-level source). Asset: [`napi-rs-canvas-1.2.1-mpl-source.tar.gz`](https://github.com/rolewest/jm-licenses/releases/download/src-canvas-1.2.1-r1/napi-rs-canvas-1.2.1-mpl-source.tar.gz) (tag `src-canvas-1.2.1-r1`). Measured asset: 170,040 bytes, SHA-256 `445e2e88f1ffe3004b39fb11d0e67eed821c8387641115e00ad209e9a3148d82`. Exact unmodified .crate source for the four MPL-2.0 crates in the Canvas 1.2.1 closure (nested under pdfjs-dist in the Books snapshot), per-file SHA-256 inventory, upstream tag Cargo.lock, canonical MPL-2.0 and upstream Canvas licence. No JM source and no relinking is required.

## How to obtain the source

Download the named source asset from the linked immutable release tag. If a download is unavailable, open an issue in the same repository, or use the alternative upstream links below. Only the identified third-party source and build/relink materials are provided; JM and add-in proprietary source is not included.

## Upstream source references

- Canvas binding repository: <https://github.com/Brooooooklyn/canvas>; Cargo.lock at tag 1.0.11 identifies the four MPL crate versions.
- Crate sources: <https://crates.io/crates/cssparser/0.38.0>, <https://crates.io/crates/cssparser-color/0.6.0>, <https://crates.io/crates/cssparser-macros/0.7.0>, <https://crates.io/crates/dtoa-short/0.3.5>.
- Canvas binding repository: <https://github.com/Brooooooklyn/canvas>; Cargo.lock at tag 1.2.1 identifies the four MPL crate versions.
- Crate sources: <https://crates.io/crates/cssparser/0.38.0>, <https://crates.io/crates/cssparser-macros/0.7.1>, <https://crates.io/crates/dtoa-short/0.3.5>, <https://crates.io/crates/selectors/0.43.0>.

## Note on modifications

No Mediabunny or Canvas MPL-covered file was modified. web-demuxer, FFmpeg, libvpx and Opus are unmodified upstream sources built with the documented flags. If a future release modifies an MPL-covered or LGPL-covered file, its source and build script must be updated in a new immutable kit tag before that release ships.
