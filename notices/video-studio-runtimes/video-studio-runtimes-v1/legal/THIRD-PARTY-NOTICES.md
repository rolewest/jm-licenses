# Third-party software and licences — Video Studio media runtimes

- **Product:** Video Studio media runtimes video-studio-runtimes-v1 (docs/releases/video-studio-runtimes-v1/runtime-manifest.json (tag video-studio-runtimes-v1))
- **Distribution:** Managed Video Studio runtime downloads (FFmpeg 8.1.4, libvpx 1.17.0, Opus 1.6.1, winpthreads, whisper.cpp b5454, Whisper small-q8_0 model)
- **Companion files:** full licence texts are in `THIRD-PARTY-LICENSES.txt` and `licenses/`; upstream notice packs are retained verbatim under `upstream-notices/`; source information is in `SOURCE-OFFERS.md`; machine-readable data is in `ATTRIBUTION.json`.

Downloaded and hash-verified after Video Studio installation. FFmpeg 8.1.4 is a custom LGPL-2.1-or-later shared build with libvpx 1.17.0 and Opus 1.6.1 statically linked; each of its six platform archives carries notices and exact source. Whisper and its model are MIT (reproducibility source offered).

**Placement:** Runtime notice, source-offer and replacement files ship in the add-in legal folder before download and inside each runtime archive. The official managed runtime folder is verified and not edited in place; build a complete compatible replacement tree and select it with JM_VIDEO_FFMPEG/JM_VIDEO_FFPROBE (same directory) or a matching ffmpeg/ffprobe pair on PATH.

## Components and attribution

Licence expressions below are the exact audited expressions. Where a dual licence exists, the option relied on by this distribution is identified in the notes; the canonical texts required by the distribution are under `licenses/`. Alternate copyright lines found in upstream licence files are retained verbatim in `upstream-notices/`.

| Component | Version | Licence | Attribution | Upstream notices |
|---|---|---|---|---|
| FFmpeg | 8.1.4 | LGPL-2.1-or-later | A1 | N5, N6, N4, N3, N9, N8, N7, N2, N1 |
| libvpx | 1.17.0 | BSD-3-Clause | A2 | N3 |
| mingw-w64 winpthreads (LLVM-MinGW 20261202) | LLVM-MinGW 20261202 | permissive (see LICENSE-WINPTHREAD.txt) | A3 | N2 |
| Opus | 1.6.1 | BSD-3-Clause | A4 | N9 |
| Whisper ggml-small-q8_0 model | ggml-small-q8_0.bin (HF revision 5359861c739e955e79d9a303bcbc70fb988958b1) | MIT | A5 | N8 |
| whisper.cpp whisper-cli runtime | b5454 (commit d1be6fde11ac6e0407606b4e42fe72d34add8037) | MIT | A6 | N7 |

## Attribution statements

Each distinct attribution/copyright statement appears once and is referenced by ID in the table. No distinct statement is dropped.

- **A1** — FFmpeg contributors *(components: FFmpeg@8.1.4)*
- **A2** — libvpx contributors *(components: libvpx@1.17.0)*
- **A3** — mingw-w64 winpthreads (LLVM-MinGW 20261202) contributors *(components: mingw-w64 winpthreads (LLVM-MinGW 20261202)@LLVM-MinGW 20261202)*
- **A4** — Opus contributors *(components: Opus@1.6.1)*
- **A5** — OpenAI Whisper / whisper.cpp contributors *(components: Whisper ggml-small-q8_0 model@ggml-small-q8_0.bin (HF revision 5359861c739e955e79d9a303bcbc70fb988958b1))*
- **A6** — whisper.cpp whisper-cli runtime contributors *(components: whisper.cpp whisper-cli runtime@b5454 (commit d1be6fde11ac6e0407606b4e42fe72d34add8037))*

## Upstream notice files retained verbatim

- **N1** — `legal/upstream-notices/09e5730c2a95/THIRD-PARTY-NOTICES.md` — 2,670 B — SHA-256 `09e5730c2a952cf259bff4fd0c74bd1d1d658af4ba6a27e45bfece7115a4548c` — applies to: FFmpeg@8.1.4
- **N2** — `legal/upstream-notices/1c8d23063c37/LICENSE-WINPTHREAD.txt` — 2,940 B — SHA-256 `1c8d23063c3772b9435831410b31b51fef3d9cf2138a442dc367ef5d72239f67` — applies to: FFmpeg@8.1.4, mingw-w64 winpthreads (LLVM-MinGW 20261202)@LLVM-MinGW 20261202
- **N3** — `legal/upstream-notices/2cc37f6df345/LICENSE-libvpx.txt` — 1,568 B — SHA-256 `2cc37f6df345042b32a0c99615d89b8eb079ef094c1edcfa4f57ba8f77d9809e` — applies to: FFmpeg@8.1.4, libvpx@1.17.0
- **N4** — `legal/upstream-notices/36f6e2cb63f6/LICENSE-FFMPEG.txt` — 4,473 B — SHA-256 `36f6e2cb63f6a40a72b5c1b6169fb03f338d7eccd336fb3ccd4dcc0b49116dd1` — applies to: FFmpeg@8.1.4
- **N5** — `legal/upstream-notices/37828f96b745/COPYING.LGPLv2.1` — 27,019 B — SHA-256 `37828f96b745455c387a19946bc005b5e0b7c4cef782bbd67e9de5130d7d0bdc` — applies to: FFmpeg@8.1.4
- **N6** — `legal/upstream-notices/ba55d5878119/LICENSE-FFMPEG.md` — 2,005 B — SHA-256 `ba55d58781194d4b88bc8e79d502fed3c5c23343fb709914a3c7250f329b67d6` — applies to: FFmpeg@8.1.4
- **N7** — `legal/upstream-notices/bcd8ec749126/LICENSE-WHISPER.txt` — 1,099 B — SHA-256 `bcd8ec749126d45cb06737d0690295d73df4b6e7e194205bcf91190368f27285` — applies to: FFmpeg@8.1.4, whisper.cpp whisper-cli runtime@b5454 (commit d1be6fde11ac6e0407606b4e42fe72d34add8037)
- **N8** — `legal/upstream-notices/c49a5e319277/LICENSE-WHISPER.md` — 1,606 B — SHA-256 `c49a5e3192772f5c5ca202dbda80635070ce575611b4faf8b52962c2512bf061` — applies to: FFmpeg@8.1.4, Whisper ggml-small-q8_0 model@ggml-small-q8_0.bin (HF revision 5359861c739e955e79d9a303bcbc70fb988958b1)
- **N9** — `legal/upstream-notices/cbd8bd07329a/LICENSE-opus.txt` — 1,989 B — SHA-256 `cbd8bd07329a234413710c02b19d22c0cf78fc451882593e817130779b5455e3` — applies to: FFmpeg@8.1.4, Opus@1.6.1

## Required canonical licence texts

Required (3): `BSD-3-Clause`, `LGPL-2.1-or-later`, `MIT`.

## Source code

Some third-party components require corresponding source or source/relink materials. See `SOURCE-OFFERS.md` for the exact versions, immutable release tags and asset names.

## Licence texts

The full canonical texts and component-specific upstream notices are provided in `licenses/` and `upstream-notices/`; `THIRD-PARTY-LICENSES.txt` compiles them for convenient reading (very large third-party notice packs such as Chromium are kept as separate verbatim files).
