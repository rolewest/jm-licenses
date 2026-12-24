# Source kits

The source archives are release assets attached to the tags below. They are **not** stored in Git
history. This directory records the index; see `index.json`.

| Unit | Asset | Bytes | SHA-256 | Tag |
|---|---|---:|---|---|
| canvas-1.0.6 | `napi-rs-canvas-1.0.6-mpl-source.tar.gz` | 112074 | `1c7694105aa1a27ca4dfd61f9e875fda55163506a2fa56f5d59eead467c887fb` | `src-canvas-1.0.6-r1` |
| canvas-1.0.11 | `napi-rs-canvas-1.0.11-mpl-source.tar.gz` | 112316 | `54dc43fbb74db77413ae14a3551db94281c4733b0b9331a637dc7283bd5055c8` | `src-canvas-1.0.11-r1` |
| canvas-1.2.1 | `napi-rs-canvas-1.2.1-mpl-source.tar.gz` | 170040 | `445e2e88f1ffe3004b39fb11d0e67eed821c8387641115e00ad209e9a3148d82` | `src-canvas-1.2.1-r1` |
| mediabunny-1.40.1 | `mediabunny-1.40.1-source.tar.gz` | 52482953 | `cdcb3efb3725560afc1c4334c0c5e5e732bc4e28ec3b86e396105077faa9ebc5` | `src-mediabunny-1.40.1-r1` |
| mediabunny-1.64.0 | `mediabunny-1.64.0-source.tar.gz` | 67776435 | `4399700b4410537b794314fcd4765b5d58ecf4d133463d96b2096a5792612d19` | `src-mediabunny-1.64.0-r1` |
| ffmpeg-native | `ffmpeg-8.1.4-native-source-kit.tar.xz` | 27948436 | `74b5522e56f84c5fe822e0e6ccd768047ff2a781a8497fa5ab402f15579b8f09` | `video-studio-runtimes-v1` |
| web-demuxer-wasm | `web-demuxer-4.0.0-ffmpeg-e38092ef-kit.tar.xz` | 25448228 | `75319bec79fc8873f68de36efdd0660eb8f4ea46af974290591df0aeb7ff2196` | `src-web-demuxer-4.0.0-r1` |
| opencode-bun | `opencode-1.18.31-bun-1.3.14-relink-kit.tar.xz` | 451908724 | `d2ac6ec957f10adbc97e7c1de9fb80f6fff259eb05e878d0e2c0316d4bc365b3` | `src-opencode-1.18.31-bun-1.3.14-r1` |

Each source kit contains its build/relink instructions and written source offer. The operative
customer-facing offer for a distribution is in that distribution's `SOURCE-OFFERS.md` inside its
notice bundle. See also the root `SOURCE-OFFERS.md`.

## OpenCode/Bun source-kit findings — dispositions

The findings concern OpenCode 1.18.31/Bun 1.3.14 (MIT) statically linking JavaScriptCore/WTF
(LGPL-2.0-or-later) and TinyCC (LGPL-2.1). The published `src-opencode-1.18.31-bun-1.3.14-r1` kit
(`opencode-1.18.31-bun-1.3.14-relink-kit.tar.xz`, tag
`src-opencode-1.18.31-bun-1.3.14-r1`) is unchanged. Its `RELINK-BLOCKER.md` lists seven remaining
engineering gaps. Each was checked against the archive contents. None is a missing corresponding
source, notice, written offer, or build/relink instruction, so no new source-kit revision is
required.

1. **Other four JM targets not built (linux-x64, linux-arm64, darwin-x64, darwin-arm64).** The kit
   contains the OpenCode, Bun, TinyCC and buildable patched WebKit source archives, exact build
   configuration, and `RELINK-INSTRUCTIONS.md` for matching hosts. `VALIDATION-WIN32-X64-2026-12-21.md`
   records that these four targets were not rebuilt on the Windows host. This is an unperformed
   optional validation, not missing source or instructions; LGPL does not require JM to prebuild
   every target.
2. **JSC/WTF relink marker not separately tested.** The recorded proof exercised a TinyCC marker
   (`VALIDATION-WIN32-X64-2026-12-21.md`, `validation/jm-tinycc-relink.patch`, baseline and modified
   hashes, runtime-test log). `RELINK-INSTRUCTIONS.md` §6–7 gives the same verification procedure
   for JSC/WTF; only the separate test run was not performed. The JSC/WTF source and notices are
   present.
3. **Official ReleaseSafe profile not reproduced within the 6 GB local cap.** The validation
   record documents that `ci-zig-only` `ReleaseSafe` peaked at 6,148.5–6,185 MB and that the local
   proof used validation-only `ReleaseSmall` + `BUN_BUILD_FAST=1`. No production binary was produced
   or shipped; the build instructions cover both the normal profile and the local cap. This is an
   environment/validation limit, not missing source or relink instructions.
4. **No per-target object/static-library kit.** The source-based route supplies the complete
   source, build scripts and relinking instructions, and `RELINK-INSTRUCTIONS.md` §8 lists the
   optional object/static-library collector paths. Upstream Bun publishes no object kit, and an
   object kit is not required for the source-based route. No material is missing.
5. **Only the win32-x64 executable hash was measured locally.** `npm-platforms.json` contains all
   12 `opencode-*` platform package records with their npm registry SHA-512 integrity values; its
   `measuredBinaries` list contains the locally measured win32-x64 hash only. The unmeasured
   hashes are a local validation gap, not missing source or metadata.
6. **Permissive dependencies fetched by Bun's pinned build scripts.** `RELINK-INSTRUCTIONS.md`
   §2–3 states that a rebuild needs network access to GitHub/Bun dependency sources or a
   pre-populated cache. The kit includes the corresponding LGPL source archives
   (`source/*.tar.gz`), build configuration, and pinned tool download locations. Non-LGPL build
   dependencies are not part of the LGPL corresponding source; the build-host requirement is
   documented, so no source or instruction is missing.
7. **Validation binaries removed after hashes were recorded.** `VALIDATION-WIN32-X64-2026-12-21.md`,
   `validation/BUILD-ARTIFACTS-MANIFEST.json`, the patch, hash records and selected logs are retained
   in the kit. The large validation executables and static archive were temporary test artifacts,
   not distributed components or required corresponding source. No legal deliverable is missing.

The source archive is therefore complete under the source-based route; further per-target builds
or JSC/WTF/ReleaseSafe validation are optional engineering work, not repository blockers.
