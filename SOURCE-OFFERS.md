# Source offers — index

This page indexes the written source offers included with each JM, add-in and media-runtime notice
bundle. It is an index only: the operative offer wording for a distribution is in that
distribution's `SOURCE-OFFERS.md` inside its bundle, together with the exact source-kit tag, asset
name, byte size and SHA-256.

JM and add-in proprietary source code is not included in any offer. The offers cover only the
identified third-party components and their corresponding source/build materials.

| Distribution | Bundle | Offer file | Source-kit tag(s) |
| --- | --- | --- | --- |
| JM 0.2.2 | `notices/jm/jm-0.2.2/legal/` | `SOURCE-OFFERS.md` | `src-canvas-1.0.6-r1`, `src-opencode-1.18.31-bun-1.3.14-r1` |
| Video Studio 0.1.0 | `notices/jm-video/jm-video-0.1.0/legal/` | `SOURCE-OFFERS.md` | `src-mediabunny-1.40.1-r1`, `src-mediabunny-1.64.0-r1`, `src-web-demuxer-4.0.0-r1` |
| Video Studio media runtimes video-studio-runtimes-v1 | `notices/video-studio-runtimes/video-studio-runtimes-v1/legal/` | `SOURCE-OFFERS.md` | `video-studio-runtimes-v1` |
| Books 1.1.1 | `notices/jm-accounting/jm-accounting-1.1.1/legal/` | `SOURCE-OFFERS.md` | `src-canvas-1.0.11-r1`, `src-canvas-1.2.1-r1` |
| Books OCR models (PP-OCRv6 tiny defaults) HF b703cc4d45acb2fd6efa0f1de1abc2c6d2938730 | `notices/books-ocr-models/books-ocr-models-1.1.1/legal/` | `SOURCE-OFFERS.md` | none |
| JM OCR language data (English, best-int) 4.0.0_best_int | `notices/jm-ocr-traineddata/jm-0.2.2-r2/legal/` | `SOURCE-OFFERS.md` | none |
| Photo Drafts 0.1.0 | `notices/jm-photo/jm-photo-0.1.0/legal/` | `SOURCE-OFFERS.md` | none |
| Email Drafts 0.3.0 | `notices/jm-drafts/jm-drafts-0.3.0/legal/` | `SOURCE-OFFERS.md` | none |
| Pipeline 0.2.0 | `notices/jm-pipeline/jm-pipeline-0.2.0/legal/` | `SOURCE-OFFERS.md` | none |
| Create Invoice 1.0.0 | `notices/jm-stripe-invoice/jm-stripe-invoice-1.0.0/legal/` | `SOURCE-OFFERS.md` | none |

The JM OCR language data notice bundle was revised for wording accuracy after its original
publication. Its current immutable bundle is tag `jm-0.2.2-r2`, asset
`legal-jm-ocr-traineddata-jm-0.2.2-r2.tar.gz` (path
`notices/jm-ocr-traineddata/jm-0.2.2-r2/legal/`). The original
`legal-jm-ocr-traineddata-jm-0.2.2.tar.gz` asset stays attached to `jm-0.2.2` unchanged and is
superseded by this revision. It carries no third-party source-code offer.

## Written-offer summary

- **LGPL-2.1-or-later (FFmpeg shared libraries and OpenCode/Bun components):** exact corresponding
  source, build scripts, records and relinking instructions are in the named source kit and/or the
  `source/` directory of each FFmpeg archive. The publisher offers a copy on request at no charge
  beyond media/shipping through the repository issue tracker, for at least three years from the
  release date. Complete replacement of FFmpeg is supported through the documented complete-provider
  routes (`JM_VIDEO_FFMPEG`/`JM_VIDEO_FFPROBE` in one directory, or a compatible system
  `ffmpeg`/`ffprobe` pair on `PATH`); users must not edit the checksum-protected managed runtime
  folder in place. See `REPLACEMENT.md` in the `video-studio-runtimes-v1` bundle.
- **MPL-2.0 (Mediabunny, Canvas and its MPL-covered transitive crates):** the corresponding source
  for the exact distributed versions is in the named per-version source kits. No JM-proprietary
  source is offered or required.
- **MIT / BSD / Apache / other notices:** licence texts and attributions are in each bundle's
  `THIRD-PARTY-NOTICES.md` and `THIRD-PARTY-LICENSES.txt`; those components do not impose the
  LGPL/MPL source-offer mechanism.

## Runtime notice placement

- `SOURCE-OFFERS.md` in each notice bundle is the customer-facing offer for that distribution.
- The FFmpeg source kit carries the kit-level `SOURCE-OFFER.md` and `REPLACEMENT.md`.
- `REPLACEMENT.md` is also shipped in the `video-studio-runtimes-v1` notice bundle (and therefore in
  the installed `legal/runtime-notices/video-studio-runtimes-v1/` folder) and in future runtime archives.
- No separate copy of `SOURCE-OFFER.md` or `REPLACEMENT.md` is placed at the repository root.
