# FFmpeg licensing — LGPL-2.1-or-later

The six FFmpeg 8.1.4 archives in this release are separate command-line programs spawned by Video
Studio. JM does not link `libav*` into the application.

## Build facts

- Source: unmodified FFmpeg 8.1.4, `https://ffmpeg.org/releases/ffmpeg-8.1.4.tar.xz`,
  SHA-256 `8155bdaf6640bfcec206d543a152832d1737a225eb64edf7d9e4f912f0f04bac`, GPG `VALIDSIG`
  `FCF986EA15E6E293A5644F10B4322F04D67658D8`.
- External libraries: libvpx 1.17.0 and Opus 1.6.1, both BSD-3-Clause, statically linked into the
  FFmpeg libraries.
- Configuration: `--enable-shared --disable-static --disable-network --disable-autodetect`, with
  libvpx and Opus enabled. No `--enable-gpl`, no `--enable-nonfree`, no `--enable-version3`.
- `ffmpeg -L` reports the **Lesser** General Public License on every archive; `-buildconf` carries no
  GPL, nonfree or version3 flag.
- No patches are applied. The exact configure line, compiler, architecture, minimum OS/glibc and
  dependency list are recorded in each archive's `BUILD-INFO.json`.

## Licence texts

The complete texts are in this directory:

| File | What it is |
| --- | --- |
| `COPYING.LGPLv2.1` | GNU Lesser General Public License 2.1 |
| `LICENSE-FFMPEG.txt` | FFmpeg's own licence explanation |
| `LICENSE-libvpx.txt` | libvpx BSD-3-Clause notice |
| `LICENSE-opus.txt` | Opus BSD-3-Clause notice |
| `LICENSE-WINPTHREAD.txt` | LLVM-MinGW winpthread notice, Windows x64 archive only |

Each runtime archive repeats the relevant texts in its root and carries the exact source under
`source/`.

## Source and relinking

See `SOURCE-OFFER-FFMPEG.md`. Linux binaries carry `RUNPATH=$ORIGIN/lib`; macOS dylibs use
`@executable_path/lib`; Windows DLLs sit beside the executables. The shared build is deliberate so
the libraries remain replaceable. Video Studio does not link them into JM.

Codec patent obligations are separate from copyright and have not been reviewed. This is not legal
advice.
