# Source information and offers — Video Studio media runtimes video-studio-runtimes-v1

This file covers third-party components distributed with Video Studio media runtimes video-studio-runtimes-v1. It does not offer or disclose Video Studio media runtimes or JM proprietary source code.

The exact corresponding source materials for this release are provided in the project licence repository:
<https://github.com/rolewest/jm-licenses>

Release tag for this distribution: `video-studio-runtimes-v1`. Source-kit assets are attached to their own immutable source tags below; no asset is overwritten for a later release.

- **FFmpeg 8.1.4 native runtimes (all six platforms) — includes libvpx 1.17.0 and Opus 1.6.1** — LGPL-2.1-or-later (FFmpeg shared libraries); BSD-3-Clause (libvpx, Opus). Asset: [`ffmpeg-8.1.4-native-source-kit.tar.xz`](https://github.com/rolewest/jm-licenses/releases/download/video-studio-runtimes-v1/ffmpeg-8.1.4-native-source-kit.tar.xz) (tag `video-studio-runtimes-v1`). Measured asset: 27,948,436 bytes, SHA-256 `74b5522e56f84c5fe822e0e6ccd768047ff2a781a8497fa5ab402f15579b8f09`. Exact unmodified FFmpeg 8.1.4 (SHA-256 8155bdaf6640bfcec206d543a152832d1737a225eb64edf7d9e4f912f0f04bac), libvpx 1.17.0 and Opus 1.6.1 source archives; per-platform BUILD-INFO configuration for darwin-x64, darwin-arm64, linux-x64, linux-arm64, win32-x64 and win32-arm64; build-ffmpeg-runtime.sh plus the macOS helper, notices, SOURCE-OFFER.md and REPLACEMENT.md. Replacement uses a complete compatible runtime tree selected through JM_VIDEO_FFMPEG/JM_VIDEO_FFPROBE (same directory) or a system ffmpeg/ffprobe pair on PATH; do not edit the hashed managed runtime folder.

## How to obtain the source

Download the named source asset from the linked immutable release tag. If a download is unavailable, open an issue in the same repository, or use the alternative upstream links below. Only the identified third-party source and build/relink materials are provided; JM and add-in proprietary source is not included.

## Upstream source references

- FFmpeg 8.1.4 source: <https://ffmpeg.org/releases/ffmpeg-8.1.4.tar.xz> (SHA-256 `8155bdaf6640bfcec206d543a152832d1737a225eb64edf7d9e4f912f0f04bac`).
- libvpx 1.17.0 source: <https://github.com/webmproject/libvpx/archive/refs/tags/v1.17.0.tar.gz>.
- Opus 1.6.1 source: <https://downloads.xiph.org/releases/opus/opus-1.6.1.tar.gz>.
- FFmpeg build configuration is LGPL-2.1-or-later with `--enable-shared --disable-static --disable-network --disable-autodetect --enable-libvpx --enable-libopus`; the kit contains each platform BUILD-INFO.json and build-ffmpeg-runtime.sh.

## Note on modifications

No Mediabunny or Canvas MPL-covered file was modified. web-demuxer, FFmpeg, libvpx and Opus are unmodified upstream sources built with the documented flags. If a future release modifies an MPL-covered or LGPL-covered file, its source and build script must be updated in a new immutable kit tag before that release ships.
