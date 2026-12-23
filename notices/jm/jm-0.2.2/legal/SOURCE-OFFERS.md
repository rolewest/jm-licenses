# Source information and offers — JM 0.2.2

This file covers third-party components distributed with JM 0.2.2. It does not offer or disclose JM or JM proprietary source code.

The exact corresponding source materials for this release are provided in the project licence repository:
<https://github.com/rolewest/jm-licenses>

Release tag for this distribution: `jm-0.2.2`. Source-kit assets are attached to their own immutable source tags below; no asset is overwritten for a later release.

- **@napi-rs/canvas 1.0.6 — MPL-2.0 crate closure** — MPL-2.0 (file-level source; MIT binding + Skia BSD-3 notice are in the notices). Asset: [`napi-rs-canvas-1.0.6-mpl-source.tar.gz`](https://github.com/rolewest/jm-licenses/releases/download/src-canvas-1.0.6-r1/napi-rs-canvas-1.0.6-mpl-source.tar.gz) (tag `src-canvas-1.0.6-r1`). Measured asset: 112,074 bytes, SHA-256 `1c7694105aa1a27ca4dfd61f9e875fda55163506a2fa56f5d59eead467c887fb`. Exact unmodified .crate source for the four MPL-2.0 crates in the Canvas 1.0.6 closure, per-file SHA-256 inventory, reconstructed Cargo.lock (checksums verified against crates.io), canonical MPL-2.0 and upstream Canvas licence. No JM source and no relinking is required; MPL-2.0 is file-level.
- **OpenCode 1.18.31 + embedded Bun 1.3.14 (source / relink kit)** — MIT (OpenCode, Bun) + LGPL-2 (JavaScriptCore/WebKit) + LGPL-2.1 (TinyCC) + linked-library notices. Asset: [`opencode-1.18.31-bun-1.3.14-relink-kit.tar.xz`](https://github.com/rolewest/jm-licenses/releases/download/src-opencode-1.18.31-bun-1.3.14-r1/opencode-1.18.31-bun-1.3.14-relink-kit.tar.xz) (tag `src-opencode-1.18.31-bun-1.3.14-r1`). Measured asset: 451,908,724 bytes, SHA-256 `d2ac6ec957f10adbc97e7c1de9fb80f6fff259eb05e878d0e2c0316d4bc365b3`. Exact source pins and rebuild/relink instructions: OpenCode tag v1.18.31 commit 014614d35b397775e5d397a490fc72368c894ec2; Bun tag v1.3.14 commit 0d9b296af33f2b851fcbf4df3e9ec89751734ba4; patched WebKit/JSC commit 5488984d20e0dbfe4be2c3ba8fb18eb81a5e0e8b (buildable source tree included; test/benchmark/website suites omitted for size, full tree via the documented git fetch); TinyCC commit 12882eee073cfe5c7621bcfadf679e1372d4537b plus Bun patch patches/tinycc/tcc.h.patch. JavaScriptCore/WTF are LGPL-2.0-or-later and TinyCC LGPL-2.1; the kit contains full LGPL source, notices, build settings, 12-platform package metadata, rebuild/relink instructions, validation records and TinyCC relink proof records. The Bun Zig compiler fork is a build-time compiler only and is not shipped or embedded in OpenCode/Bun. The shipped opencode.exe can be replaced directly at resources/app/node_modules/opencode-ai/bin/opencode.exe without JM source changes.

## How to obtain the source

Download the named source asset from the linked immutable release tag. If a download is unavailable, open an issue in the same repository, or use the alternative upstream links below. Only the identified third-party source and build/relink materials are provided; JM and add-in proprietary source is not included.

## Upstream source references

- Canvas binding repository: <https://github.com/Brooooooklyn/canvas>; Cargo.lock at tag 1.0.6 identifies the four MPL crate versions.
- Crate sources: <https://crates.io/crates/cssparser/0.37.0>, <https://crates.io/crates/cssparser-color/0.5.0>, <https://crates.io/crates/cssparser-macros/0.7.0>, <https://crates.io/crates/dtoa-short/0.3.5>.
- OpenCode v1.18.31: <https://github.com/anomalyco/opencode/tree/014614d35b397775e5d397a490fc72368c894ec2>.
- Bun v1.3.14: <https://github.com/oven-sh/bun/tree/0d9b296af33f2b851fcbf4df3e9ec89751734ba4>; its tag LICENSE.md (retained in `upstream-notices/`) lists JavaScriptCore/WebKit LGPL-2 and statically linked libraries.
- Patched WebKit: <https://github.com/oven-sh/WebKit/tree/5488984d20e0dbfe4be2c3ba8fb18eb81a5e0e8b>; JavaScriptCore/WTF are LGPL-2.0-or-later and bmalloc is BSD permissive. The kit includes the buildable WebKit source tree at this commit (test/website suites omitted for size; full tree via the kit git fetch helper).
- TinyCC: <https://github.com/oven-sh/tinycc/tree/12882eee073cfe5c7621bcfadf679e1372d4537b> plus Bun patch `patches/tinycc/tcc.h.patch` (LGPL-2.1).
- Bun Zig compiler fork (build-time only, not shipped): <https://github.com/oven-sh/zig/tree/04e7f6ac1e009525bc00934f20199c68f04e0a24>.

## Note on modifications

No Mediabunny or Canvas MPL-covered file was modified. web-demuxer, FFmpeg, libvpx and Opus are unmodified upstream sources built with the documented flags. If a future release modifies an MPL-covered or LGPL-covered file, its source and build script must be updated in a new immutable kit tag before that release ships.
