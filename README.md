# jm-licenses

`jm-licenses` holds the third-party licence texts, per-distribution notice bundles and source-kit
release assets for JM (JustMe + My Business), its add-ins and its media runtimes. JM and add-in
proprietary source code is not included.

## Contents

- `LICENSES/` — 16 canonical SPDX licence texts (14 required families plus optional `CC0-1.0` and `Unlicense`).
- `notices/<distribution>/<tag>/legal/` — 10 per-distribution bundles: human-readable
  `THIRD-PARTY-NOTICES.md`, full texts `THIRD-PARTY-LICENSES.txt`, canonical `licenses/*.txt`,
  verbatim `upstream-notices/`, `SOURCE-OFFERS.md` and machine-readable `ATTRIBUTION.json`. The
  `video-studio-runtimes-v1` bundle also carries `REPLACEMENT.md` for the FFmpeg complete-provider route.
- `releases/<tag>/manifest.json` and `SHA256SUMS` — immutable-tag metadata and asset checksums.
- `source-kits/` — metadata index only; source archives are release assets attached to the listed
  tags and are not stored in Git. The seven OpenCode/Bun `RELINK-BLOCKER.md` findings are
  dispositioned in `source-kits/README.md`.
- `SOURCE-OFFERS.md` — index of the source offers by distribution and release tag.
- `VERIFICATION.json` — counts and asset checksums recorded for this repository tree.
- `scripts/verify-release-assets.mjs` — offline verifier for the tree and all 20 release assets.

Release assets are attached to their immutable GitHub release tags; they are never committed to Git.
`release-assets/` is a local staging folder for upload and is ignored by `.gitignore`.

## How to obtain source

Each bundle's `SOURCE-OFFERS.md` names the exact source asset, release tag, byte size and SHA-256.
Download the asset from the matching immutable GitHub release tag, or open an issue in this
repository if the download is unavailable. Only the identified third-party source and build/relink
materials are offered; JM and add-in proprietary source is not included.

For FFmpeg, the official managed runtime folder is SHA-256-checked and must not be edited in place.
A compatible complete replacement runtime tree can be selected with
`JM_VIDEO_FFMPEG`/`JM_VIDEO_FFPROBE` (both executables in one directory) or a matching
`ffmpeg`/`ffprobe` pair on `PATH`. Exact steps are in `REPLACEMENT.md` in the
`video-studio-runtimes-v1` bundle.

## Tag rules

- One immutable tag per shipped app/add-in/runtime release; one immutable source-kit tag per kit
  (`...-r1`, next change `-r2`). Existing tags and assets are never overwritten or moved.
- A corrected published notice bundle gets a new immutable revision tag (for example
  `jm-0.2.2-r2`); the old asset stays untouched and is marked superseded.
- Every distribution manifest names its notice bundle and source-kit assets with measured bytes and SHA-256.
- No GitHub Actions or CI workflows are part of this repository.

## Release tags

| Tag | Asset(s) |
| --- | --- |
| `books-ocr-models-1.1.1` | `legal-books-ocr-models-books-ocr-models-1.1.1.tar.gz`, `books-ocr-models-pp-ocrv6-tiny-hf-b703cc4d.tar.gz` (optional) |
| `jm-0.2.2` | `legal-jm-jm-0.2.2.tar.gz`, `legal-jm-ocr-traineddata-jm-0.2.2.tar.gz` (original OCR bundle, superseded by `jm-0.2.2-r2`) |
| `jm-0.2.2-r2` | `legal-jm-ocr-traineddata-jm-0.2.2-r2.tar.gz` |
| `jm-accounting-1.1.1` | `legal-jm-accounting-jm-accounting-1.1.1.tar.gz` |
| `jm-drafts-0.3.0` | `legal-jm-drafts-jm-drafts-0.3.0.tar.gz` |
| `jm-photo-0.1.0` | `legal-jm-photo-jm-photo-0.1.0.tar.gz` |
| `jm-pipeline-0.2.0` | `legal-jm-pipeline-jm-pipeline-0.2.0.tar.gz` |
| `jm-stripe-invoice-1.0.0` | `legal-jm-stripe-invoice-jm-stripe-invoice-1.0.0.tar.gz` |
| `jm-video-0.1.0` | `legal-jm-video-jm-video-0.1.0.tar.gz` |
| `src-canvas-1.0.11-r1` | `napi-rs-canvas-1.0.11-mpl-source.tar.gz` |
| `src-canvas-1.0.6-r1` | `napi-rs-canvas-1.0.6-mpl-source.tar.gz` |
| `src-canvas-1.2.1-r1` | `napi-rs-canvas-1.2.1-mpl-source.tar.gz` |
| `src-mediabunny-1.40.1-r1` | `mediabunny-1.40.1-source.tar.gz` |
| `src-mediabunny-1.64.0-r1` | `mediabunny-1.64.0-source.tar.gz` |
| `src-opencode-1.18.31-bun-1.3.14-r1` | `opencode-1.18.31-bun-1.3.14-relink-kit.tar.xz` |
| `src-web-demuxer-4.0.0-r1` | `web-demuxer-4.0.0-ffmpeg-e38092ef-kit.tar.xz` |
| `video-studio-runtimes-v1` | `legal-video-studio-runtimes-video-studio-runtimes-v1.tar.gz`, `ffmpeg-8.1.4-native-source-kit.tar.xz` |

The optional `books-ocr-models-pp-ocrv6-tiny-hf-b703cc4d.tar.gz` archive is an offline mirror of the
three default PP-OCRv6 tiny model files; Books fetches those files from Hugging Face on first use.

The JM OCR traineddata notice bundle was corrected for wording accuracy and is published as the
new immutable revision `jm-0.2.2-r2`. The original `legal-jm-ocr-traineddata-jm-0.2.2.tar.gz`
asset remains attached to `jm-0.2.2` unchanged and is superseded by this revision.

## Counts

- Canonical licence texts: 16 (14 mandatory + 2 optional courtesy texts)
- Notice bundles: 10 (current per-distribution bundles; the original OCR bundle is superseded by `jm-0.2.2-r2`)
- Release tags: 17
- Release assets: 20 (11 legal bundle tarballs + 8 source kits + 1 optional OCR model archive)
- Per-distribution component rows: 482
- Mandatory canonical licence families: 14
- Reconciled distinct attribution statements: 226 (229 per-distribution entries; identical statements shared across bundles are counted once)
- Books statement count: 30 specific statements (from authoritative 28 audit strings)
