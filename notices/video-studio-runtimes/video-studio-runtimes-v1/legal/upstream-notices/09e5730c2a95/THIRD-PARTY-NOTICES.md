# Third-party notices — Video Studio media runtimes

| Component | Platforms | Version | Licence | Source |
| --- | --- | --- | --- | --- |
| FFmpeg | all six | 8.1.4 | **LGPL-2.1-or-later** | `ffmpeg-8.1.4.tar.xz` |
| libvpx | all six FFmpeg archives | 1.17.0 | BSD-3-Clause | `libvpx-1.17.0.tar.gz` |
| Opus | all six FFmpeg archives | 1.6.1 | BSD-3-Clause | `opus-1.6.1.tar.gz` |
| mingw-w64 winpthreads | Windows x64 only | LLVM-MinGW 20261202 | permissive; see `LICENSE-WINPTHREAD.txt` | LLVM-MinGW |
| whisper.cpp CLI | Windows/macOS hosted; Linux upstream | b5454 (`d1be6fde…`) | MIT | whisper.cpp tag b5454 |
| whisper.cpp CLI | Linux x64/arm64 | b5454 | MIT | upstream ggml-org archive |
| Whisper model | platform-neutral | `small-q8_0` | MIT (OpenAI weights, converted) | Hugging Face revision `5359861c…` |

All FFmpeg builds are LGPL-2.1-or-later. None passes `--enable-version3`, `--enable-gpl` or
`--enable-nonfree`, and each is `--disable-network`. The only external libraries linked into the
FFmpeg libraries are libvpx 1.17.0 and Opus 1.6.1.

The Windows ARM64 runtime is pure ARM64 and does not ship winpthread. libvpx is single-threaded there
because LLVM-MinGW's aarch64 winpthread is ARM64X/ARM64EC, which Windows 10 ARM64 cannot load. This
does not remove VP9 encode/decode capability; it only removes libvpx's internal threading.

## Licence texts in each FFmpeg archive

- `COPYING.LGPLv2.1` — LGPL 2.1 text.
- `LICENSE.md` — FFmpeg's licence explanation.
- `LICENSE-libvpx` and `LICENSE-opus` — BSD-3-Clause notices.
- `SOURCE-OFFER.md` — source availability, hashes and relinking.
- `source/ffmpeg-8.1.4.tar.xz`, `source/libvpx-1.17.0.tar.gz`, `source/opus-1.6.1.tar.gz` and the
  FFmpeg detached signature.
- Windows x64 additionally: `LICENSE-winpthread.txt` for `libwinpthread-1.dll`.

Each Whisper archive contains the MIT `LICENSE`.

## What is not included

- No GPL or nonfree FFmpeg components (no x264, x265, xvid, xavs2, fdk-aac, vidstab, rubberband,
  frei0r, avisynth or zvbi).
- No Whisper model.
- No Video Studio add-in, no `index.json` entry and no JM application installer.
- No legal sign-off for codec patents or Gatekeeper/notarization.

## Validation statement

FFmpeg on Linux arm64, Windows x64 and Windows arm64 was executed on native GitHub Actions runners
in run 47431298256; Windows ARM64 is not claimed from PE inspection alone. macOS FFmpeg was built and
smoke-tested on native macOS runners, ad-hoc signed and not notarized. Whisper transcribed natively on
Windows x64/arm64 and macOS x64/arm64; Linux x64 was verified here; Linux arm64 is not claimed.
