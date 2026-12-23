# Whisper licensing — MIT

The Whisper runtime is the `whisper-cli` from **whisper.cpp b5454**
(`d1be6fde11ac6e0407606b4e42fe72d34add8037`), MIT licensed. The full upstream licence text is
`LICENSE-WHISPER.txt` in this directory and is also inside every whisper archive.

## What is distributed

| Platform | Archive | Hosted here | Built where |
| --- | --- | --- | --- |
| Linux x64 | upstream `whisper-bin-ubuntu-x64.tar.gz` | no | ggml-org |
| Linux arm64 | upstream `whisper-bin-ubuntu-arm64.tar.gz` | no | ggml-org |
| Windows x64 | `whisper-cli-win32-x64.zip` | yes | native `windows-2025` |
| Windows arm64 | `whisper-cli-win32-arm64.zip` | yes | native `windows-11-arm` |
| macOS x64 | `whisper-cli-darwin-x64.tar.gz` | yes | native `macos-15-intel` |
| macOS arm64 | `whisper-cli-darwin-arm64.tar.gz` | yes | native `macos-14` |

The Windows builds are static (`/MT`, `BUILD_SHARED_LIBS=OFF`, `GGML_OPENMP=OFF`) so they do not
require the Microsoft Visual C++ redistributable. The macOS builds use embedded Metal and are
ad-hoc signed, not notarized.

## Model

The model is **not** in this release and is not rebuilt:

- `ggml-small-q8_0.bin`, 264,464,607 bytes
- SHA-256 `49c8fb02b65e6049d5fa6c04f81f53b867b5ec9540406812c643f177317f779f`
- Hugging Face revision `5359861c739e955e79d9a303bcbc70fb988958b1`
- MIT (OpenAI Whisper weights, converted by whisper.cpp)

## Source

See `SOURCE-OFFER-WHISPER.md`. No patches are applied to whisper.cpp. The exact build is
`.github/workflows/whisper-runtimes.yml` and `addins/jm-video/scripts/build-whisper-macos.sh`.
