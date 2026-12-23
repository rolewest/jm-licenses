# Source information and offers — Video Studio 0.1.0

This file covers third-party components distributed with Video Studio 0.1.0. It does not offer or disclose Video Studio or JM proprietary source code.

The exact corresponding source materials for this release are provided in the project licence repository:
<https://github.com/rolewest/jm-licenses>

Release tag for this distribution: `jm-video-0.1.0`. Source-kit assets are attached to their own immutable source tags below; no asset is overwritten for a later release.

- **Mediabunny 1.40.1 — MPL-covered source files** — MPL-2.0 (file-level source). Asset: [`mediabunny-1.40.1-source.tar.gz`](https://github.com/rolewest/jm-licenses/releases/download/src-mediabunny-1.40.1-r1/mediabunny-1.40.1-source.tar.gz) (tag `src-mediabunny-1.40.1-r1`). Measured asset: 52,482,953 bytes, SHA-256 `cdcb3efb3725560afc1c4334c0c5e5e732bc4e28ec3b86e396105077faa9ebc5`. Upstream commit d51903edfebe9c007c6027c6943c0f60075de801; asset is the unmodified GitHub source archive at that commit, with per-file SHA-256 inventory and the published npm tarball retained in the kit. Compiled into ui/openscreen/assets/video-processing-C8vma9QV.js; no JM modification to Mediabunny files. No relinking required.
- **Mediabunny 1.64.0 — MPL-covered source files** — MPL-2.0 (file-level source). Asset: [`mediabunny-1.64.0-source.tar.gz`](https://github.com/rolewest/jm-licenses/releases/download/src-mediabunny-1.64.0-r1/mediabunny-1.64.0-source.tar.gz) (tag `src-mediabunny-1.64.0-r1`). Measured asset: 67,776,435 bytes, SHA-256 `4399700b4410537b794314fcd4765b5d58ecf4d133463d96b2096a5792612d19`. Upstream commit 49659046dfe8168b95386a6d41b531721ae53611; asset is the unmodified GitHub source archive at that commit, with per-file SHA-256 inventory and the published npm tarball retained in the kit. Vendored at ui/desktop/vendor/mediabunny/mediabunny.mjs (line-ending normalization only); no JM modification to Mediabunny files. No relinking required.
- **web-demuxer 4.0.0 + FFmpeg e38092ef9395d7049f871ef4d5411eb410e283e0 (WASM)** — MIT (web-demuxer) + LGPL-2.1-or-later (FFmpeg inside WASM). Asset: [`web-demuxer-4.0.0-ffmpeg-e38092ef-kit.tar.xz`](https://github.com/rolewest/jm-licenses/releases/download/src-web-demuxer-4.0.0-r1/web-demuxer-4.0.0-ffmpeg-e38092ef-kit.tar.xz) (tag `src-web-demuxer-4.0.0-r1`). Measured asset: 25,448,228 bytes, SHA-256 `75319bec79fc8873f68de36efdd0660eb8f4ea46af974290591df0aeb7ff2196`. Wrapper source at the npm 4.0.0 gitHead commit 005fbf4f286296c53f031ce8b54030d0a20a8744 (its package.json says 3.0.3; the release anomaly is recorded in the kit), exact FFmpeg source at commit e38092ef9395d7049f871ef4d5411eb410e283e0 (RELEASE 6.1.1), upstream Makefile and compose.yaml pinning Emscripten 3.1.60, MIT and LGPL-2.1-or-later notices, build/relink scripts and replacement instructions. ui/openscreen/wasm/web-demuxer.wasm stays a separate replaceable file and can be substituted without rebuilding JM.

## How to obtain the source

Download the named source asset from the linked immutable release tag. If a download is unavailable, open an issue in the same repository, or use the alternative upstream links below. Only the identified third-party source and build/relink materials are provided; JM and add-in proprietary source is not included.

## Upstream source references

- Mediabunny repository: <https://github.com/Vanilagy/mediabunny/tree/d51903edfebe9c007c6027c6943c0f60075de801>; npm source <https://registry.npmjs.org/mediabunny/-/mediabunny-1.40.1.tgz>.
- Mediabunny repository: <https://github.com/Vanilagy/mediabunny/tree/49659046dfe8168b95386a6d41b531721ae53611>; npm source <https://registry.npmjs.org/mediabunny/-/mediabunny-1.64.0.tgz>.
- web-demuxer source at commit 005fbf4f286296c53f031ce8b54030d0a20a8744: <https://github.com/ForeverSc/web-demuxer/tree/005fbf4f286296c53f031ce8b54030d0a20a8744>.
- FFmpeg submodule source at commit e38092ef9395d7049f871ef4d5411eb410e283e0: <https://github.com/FFmpeg/FFmpeg/tree/e38092ef9395d7049f871ef4d5411eb410e283e0>.
- The shipped file `ui/openscreen/wasm/web-demuxer.wasm` (3,150,317 B, SHA-256 `f33a4d44f60dc2e6ca63b06063ae6de575b2b86cd45d92378e21bd8a01ff12d7`) is byte-identical to npm `web-demuxer@4.0.0` and is loaded as a separate file, so a rebuilt WASM can be substituted in place.

## Note on modifications

No Mediabunny or Canvas MPL-covered file was modified. web-demuxer, FFmpeg, libvpx and Opus are unmodified upstream sources built with the documented flags. If a future release modifies an MPL-covered or LGPL-covered file, its source and build script must be updated in a new immutable kit tag before that release ships.
