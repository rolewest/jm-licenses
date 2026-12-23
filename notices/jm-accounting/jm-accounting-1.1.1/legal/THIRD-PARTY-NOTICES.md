# Third-party software and licences — Books

- **Product:** Books 1.1.1 (addins/jm-accounting/addon.json: id=jm-accounting, version=1.1.1)
- **Distribution:** Books add-in (jm-accounting-1.1.1.jmadd) plus first-use managed npm imports (62-package snapshot, 2026-12-19)
- **Companion files:** full licence texts are in `THIRD-PARTY-LICENSES.txt` and `licenses/`; upstream notice packs are retained verbatim under `upstream-notices/`; source information is in `SOURCE-OFFERS.md`; machine-readable data is in `ATTRIBUTION.json`.

Books .jmadd itself bundles no third-party code. Its declared npm packages are installed on first use into <userData>/addin-deps; this bundle includes the notices/licence texts for the audited 62-package snapshot and the two Canvas MPL source units. Platform-optional packages for other OS/CPU targets are included because one release serves all platforms.

**Placement:** The Books .jmadd carries this legal folder and re-generates the installed package notice snapshot at first use from the audited package closure recorded in ATTRIBUTION.json.

## Components and attribution

Licence expressions below are the exact audited expressions. Where a dual licence exists, the option relied on by this distribution is identified in the notes; the canonical texts required by the distribution are under `licenses/`. Alternate copyright lines found in upstream licence files are retained verbatim in `upstream-notices/`.

| Component | Version | Licence | Attribution | Upstream notices |
|---|---|---|---|---|
| @napi-rs/canvas | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A1 | N26 |
| @napi-rs/canvas | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A1 | N4 |
| @napi-rs/canvas-android-arm64 | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-android-arm64 | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-darwin-arm64 | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-darwin-arm64 | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-darwin-x64 | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-darwin-x64 | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-arm-gnueabihf | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-arm-gnueabihf | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-arm64-gnu | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-arm64-gnu | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-arm64-musl | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-arm64-musl | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-riscv64-gnu | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-riscv64-gnu | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-x64-gnu | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-x64-gnu | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-linux-x64-musl | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-linux-x64-musl | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-win32-arm64-msvc | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A2 | — |
| @napi-rs/canvas-win32-arm64-msvc | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A2 | — |
| @napi-rs/canvas-win32-x64-msvc | 1.0.11 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-color 0.6.0, cssparser-macros 0.7.0, dtoa-short 0.3.5) | A1 | N26 |
| @napi-rs/canvas-win32-x64-msvc | 1.2.1 | MIT (binding) + BSD-3-Clause (Skia) + MPL-2.0 (4 transitive crates: cssparser 0.38.0, cssparser-macros 0.7.1, dtoa-short 0.3.5, selectors 0.43.0) | A1 | N4 |
| @noble/ciphers | 2.5.0 | MIT | A3 | N42 |
| @noble/hashes | 2.5.1 | MIT | A3 | N14 |
| @pdfmake/svg-to-pdfkit | 0.2.0 | MIT | A4 | N17 |
| @techstark/opencv-js | 5.0.0-release.1 | Apache-2.0 | A5 | N37 |
| accounting-up | 0.1.6 | MIT | A6 | N8 |
| adm-zip | 0.6.1 | MIT | A7 | N23 |
| brotli | 2.2.0 | MIT | A1 | — |
| define-data-property | 1.1.4 | MIT | A8 | N33 |
| define-properties | 1.2.1 | MIT | A9 | N1 |
| dfa | 2.0.0 | MIT | A1 | — |
| es-define-property | 1.0.1 | MIT | A10 | N20 |
| es-errors | 1.3.0 | MIT | A10 | N20 |
| escape-string-regexp | 4.0.0 | MIT | A11 | N19 |
| fflate | 0.8.4 | MIT | A12 | N3 |
| fontkit | 3.1.1 | MIT | A13 | N38 |
| global-agent | 4.1.11 | BSD-3-Clause | A14 | N10 |
| globalthis | 1.0.4 | MIT | A15 | N32 |
| gopd | 1.2.0 | MIT | A16 | N40 |
| has-property-descriptors | 1.0.2 | MIT | A17 | N6 |
| linebreak | 2.2.0 | MIT | A13 | N38 |
| matcher | 4.0.0 | MIT | A11 | N19 |
| object-keys | 1.1.1 | MIT | A18 | N16 |
| onnxruntime-common | 1.31.1 | MIT | A19 | N7 |
| onnxruntime-node | 1.31.1 | MIT | A19 | N7 |
| pdfjs-dist | 6.5.438 | Apache-2.0 | A20 | N5, N29, N9, N4, N34, N39, N27, N28, N30, N24, N15, N25, N11, N18 |
| pdfkit | 0.21.0 | MIT | A21 | N21 |
| pdfmake | 0.3.16 | MIT | A22 | N31 |
| png-js | 3.0.0 | MIT | A23 | N35 |
| ppu-ocv | 4.0.1 | MIT | A24 | N2 |
| ppu-paddle-ocr | 6.12.0 | MIT | A24 | N2 |
| restructure | 3.0.2 | MIT | A25 | N36 |
| sax | 1.8.1 | BlueOak-1.0.0 | A26 | — |
| semver | 7.8.6 | ISC | A27 | N13 |
| serialize-error | 8.1.0 | MIT | A11 | N19 |
| type-fest | 0.20.2 | (MIT OR CC0-1.0) | A28 | N22 |
| unicode-properties | 2.0.2 | MIT | A29 | N12 |
| unicode-trie | 3.0.0 | MIT | A29 | N12 |
| xmldoc | 2.0.3 | MIT | A30 | N41 |

## Attribution statements

Each distinct attribution/copyright statement appears once and is referenced by ID in the table. No distinct statement is dropped.

- **A1** — Copyright (c) 2020 lynweklm@gmail.com *(components: @napi-rs/canvas@1.0.11, @napi-rs/canvas@1.2.1, @napi-rs/canvas-win32-x64-msvc@1.0.11, @napi-rs/canvas-win32-x64-msvc@1.2.1, brotli@2.2.0, dfa@2.0.0)*
- **A2** — Copyright (c) 2020 lynweklm@gmail.com; Brooooooklyn and canvas contributors *(components: @napi-rs/canvas-android-arm64@1.0.11, @napi-rs/canvas-android-arm64@1.2.1, @napi-rs/canvas-darwin-arm64@1.0.11, @napi-rs/canvas-darwin-arm64@1.2.1, @napi-rs/canvas-darwin-x64@1.0.11, @napi-rs/canvas-darwin-x64@1.2.1, @napi-rs/canvas-linux-arm-gnueabihf@1.0.11, @napi-rs/canvas-linux-arm-gnueabihf@1.2.1, @napi-rs/canvas-linux-arm64-gnu@1.0.11, @napi-rs/canvas-linux-arm64-gnu@1.2.1, @napi-rs/canvas-linux-arm64-musl@1.0.11, @napi-rs/canvas-linux-arm64-musl@1.2.1, @napi-rs/canvas-linux-riscv64-gnu@1.0.11, @napi-rs/canvas-linux-riscv64-gnu@1.2.1, @napi-rs/canvas-linux-x64-gnu@1.0.11, @napi-rs/canvas-linux-x64-gnu@1.2.1, @napi-rs/canvas-linux-x64-musl@1.0.11, @napi-rs/canvas-linux-x64-musl@1.2.1, @napi-rs/canvas-win32-arm64-msvc@1.0.11, @napi-rs/canvas-win32-arm64-msvc@1.2.1)*
- **A3** — Copyright (c) 2022 Paul Miller (https://paulmillr.com) *(components: @noble/ciphers@2.5.0, @noble/hashes@2.5.1)*
- **A4** — Copyright (c) 2019-2022 alafr *(components: @pdfmake/svg-to-pdfkit@0.2.0)*
- **A5** — Wilson *(components: @techstark/opencv-js@5.0.0-release.1)*
- **A6** — Copyright (c) 2026 accounting-up *(components: accounting-up@0.1.6)*
- **A7** — Copyright (c) 2012 Another-D-Mention Software and other contributors *(components: adm-zip@0.6.1)*
- **A8** — Copyright (c) 2023 Jordan Harband *(components: define-data-property@1.1.4)*
- **A9** — Copyright (C) 2015 Jordan Harband *(components: define-properties@1.2.1)*
- **A10** — Copyright (c) 2024 Jordan Harband *(components: es-define-property@1.0.1, es-errors@1.3.0)*
- **A11** — Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com) *(components: escape-string-regexp@4.0.0, matcher@4.0.0, serialize-error@8.1.0)*
- **A12** — Copyright (c) 2026 Arjun Barrett *(components: fflate@0.8.4)*
- **A13** — Copyright (c) 2014-present Devon Govett *(components: fontkit@3.1.1, linebreak@2.2.0)*
- **A14** — Copyright (c) 2026, Gajus Kuizinas (https://gajus.com/) *(components: global-agent@4.1.11)*
- **A15** — Copyright (c) 2016 Jordan Harband *(components: globalthis@1.0.4)*
- **A16** — Copyright (c) 2022 Jordan Harband *(components: gopd@1.2.0)*
- **A17** — Copyright (c) 2022 Inspect JS *(components: has-property-descriptors@1.0.2)*
- **A18** — Copyright (C) 2013 Jordan Harband *(components: object-keys@1.1.1)*
- **A19** — fs-eire *(components: onnxruntime-common@1.31.1, onnxruntime-node@1.31.1)*
- **A20** — Mozilla Foundation and PDF.js contributors *(components: pdfjs-dist@6.5.438)*
- **A21** — Copyright (c) 2014 Devon Govett *(components: pdfkit@0.21.0)*
- **A22** — Copyright (c) 2014-2015 bpampuch *(components: pdfmake@0.3.16)*
- **A23** — Copyright (c) 2017 Devon Govett *(components: png-js@3.0.0)*
- **A24** — Copyright (c) 2025 PT. Perkasa Pilar Utama *(components: ppu-ocv@4.0.1, ppu-paddle-ocr@6.12.0)*
- **A25** — Copyright (c) 2015-present Devon Govett *(components: restructure@3.0.2)*
- **A26** — Isaac Z. Schlueter i@izs.me http://blog.izs.me/ *(components: sax@1.8.1)*
- **A27** — Copyright (c) Isaac Z. Schlueter and Contributors *(components: semver@7.8.6)*
- **A28** — Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https:/sindresorhus.com) *(components: type-fest@0.20.2)*
- **A29** — Copyright 2018 *(components: unicode-properties@2.0.2, unicode-trie@3.0.0)*
- **A30** — Copyright 2012 Nick Farina. *(components: xmldoc@2.0.3)*

## Upstream notice files retained verbatim

- **N1** — `legal/upstream-notices/00d402c2bbe7/LICENSE` — 1,080 B — SHA-256 `00d402c2bbe7c67369bd01ce2c16b8ed46ccc949a1ee2d6bb8f9606afa8c7434` — applies to: define-properties@1.2.1
- **N2** — `legal/upstream-notices/0876ebaae29e/LICENSE` — 1,080 B — SHA-256 `0876ebaae29ef0721c14733d8e0a9a9cc4853142ed757edecb1e633fd99872a0` — applies to: ppu-ocv@4.0.1, ppu-paddle-ocr@6.12.0
- **N3** — `legal/upstream-notices/0a1df3a083d0/LICENSE` — 1,069 B — SHA-256 `0a1df3a083d0c010560aa342e87959c8c1070e6fd54545741f083f22d0c8b551` — applies to: fflate@0.8.4
- **N4** — `legal/upstream-notices/0b8e3b4f0042/LICENSE` — 2,705 B — SHA-256 `0b8e3b4f0042f33677406344854c1dcce3a2878eb3a3f6baee58c6f5752655ce` — applies to: @napi-rs/canvas-win32-x64-msvc@1.2.1, @napi-rs/canvas@1.2.1, pdfjs-dist@6.5.438
- **N5** — `legal/upstream-notices/0d542e0c8804/LICENSE` — 10,174 B — SHA-256 `0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594` — applies to: pdfjs-dist@6.5.438
- **N6** — `legal/upstream-notices/0f0ca96f5079/LICENSE` — 1,067 B — SHA-256 `0f0ca96f50793990031ebc488a38f7292ff70bce8ab6a8e5eeda674abc32ccdf` — applies to: has-property-descriptors@1.0.2
- **N7** — `legal/upstream-notices/143764b952fd/onnxruntime-v1.31.1-ThirdPartyNotices.txt` — 338,088 B — SHA-256 `143764b952fdb1a7c69ce653bfba74a7744d6a8a573bfb73e235fba356c83de3` — applies to: onnxruntime-common@1.31.1, onnxruntime-node@1.31.1
- **N8** — `legal/upstream-notices/269660ffcff4/LICENSE` — 1,071 B — SHA-256 `269660ffcff4f8d7a0439bbd18266ed65a0caaebbb9031eac3a2a5bb8ebc26bb` — applies to: accounting-up@0.1.6
- **N9** — `legal/upstream-notices/286e4fd7b447/LICENSE` — 6,553 B — SHA-256 `286e4fd7b447330b2c88e23890e3cd0a9d38cb398d4a59cb247f578ccbda3213` — applies to: pdfjs-dist@6.5.438
- **N10** — `legal/upstream-notices/2aabdab5d0ce/LICENSE` — 1,531 B — SHA-256 `2aabdab5d0ce03a7314def8222988c2da4ba593ae82ae312439e5e306001dbae` — applies to: global-agent@4.1.11
- **N11** — `legal/upstream-notices/36d847ae882f/LICENSE_QCMS` — 1,121 B — SHA-256 `36d847ae882f6574ebc72f56a4f354e4f104fde4a584373496482e97d52d31bc` — applies to: pdfjs-dist@6.5.438
- **N12** — `legal/upstream-notices/43439dbd4f43/LICENSE` — 1,040 B — SHA-256 `43439dbd4f43837aadab215cdbe5a422cc6323a50c4ea84d8d6bbc3671666a1d` — applies to: unicode-properties@2.0.2, unicode-trie@3.0.0
- **N13** — `legal/upstream-notices/4ec3d4c66cd8/LICENSE` — 765 B — SHA-256 `4ec3d4c66cd87f5c8d8ad911b10f99bf27cb00cdfcff82621956e379186b016b` — applies to: semver@7.8.6
- **N14** — `legal/upstream-notices/4f221aee6e07/LICENSE` — 1,109 B — SHA-256 `4f221aee6e072336700c408c68ab3b96a3fc09f6aebe6f48f1bd99e5ef13faec` — applies to: @noble/hashes@2.5.1
- **N15** — `legal/upstream-notices/508a77d2e7b5/LICENSE_PDFJS_QCMS` — 1,036 B — SHA-256 `508a77d2e7b51d98adeed32648ad124b7b30241a8e70b2e72c99f92d8e5874d1` — applies to: pdfjs-dist@6.5.438
- **N16** — `legal/upstream-notices/5640e5cbe2e9/LICENSE` — 1,080 B — SHA-256 `5640e5cbe2e9f57f6ccfdd8dbfbeadb875495bdbcb69d2666ce3177ccd0942e4` — applies to: object-keys@1.1.1
- **N17** — `legal/upstream-notices/56cb30504f92/LICENSE` — 1,105 B — SHA-256 `56cb30504f924336749bdc5225fd1a91f1a98ddd53acf1c0cac461168f3b9524` — applies to: @pdfmake/svg-to-pdfkit@0.2.0
- **N18** — `legal/upstream-notices/598fd7fc928e/LICENSE_QUICKJS` — 1,130 B — SHA-256 `598fd7fc928e4350abce36e337ba5a1346923c5c692f5be92c3d8e29ddd7c18d` — applies to: pdfjs-dist@6.5.438
- **N19** — `legal/upstream-notices/5c932d88256b/license` — 1,117 B — SHA-256 `5c932d88256b4ab958f64a856fa48e8bd1f55bc1d96b8149c65689e0c61789d3` — applies to: escape-string-regexp@4.0.0, matcher@4.0.0, serialize-error@8.1.0
- **N20** — `legal/upstream-notices/5e325595b4ea/LICENSE` — 1,071 B — SHA-256 `5e325595b4ea8cfec3802f545b1def5d7b73e4a5b8e9ba63e32a320f67732292` — applies to: es-define-property@1.0.1, es-errors@1.3.0
- **N21** — `legal/upstream-notices/5f0d5197d2b5/LICENSE` — 1,067 B — SHA-256 `5f0d5197d2b5d91f41de43143b0be42fb55515bc2b894f2a9b62de9f7056c0f8` — applies to: pdfkit@0.21.0
- **N22** — `legal/upstream-notices/64a93ffc0a06/license` — 1,116 B — SHA-256 `64a93ffc0a06a2266dbb57ed7ebe3b56ba66ab337b6347fabdbf86c76819fbae` — applies to: type-fest@0.20.2
- **N23** — `legal/upstream-notices/6bb5b2d4c07d/LICENSE` — 1,106 B — SHA-256 `6bb5b2d4c07d793ca928daa63a8899c6914fafb5ac3aa04ec10cae07f3d57dca` — applies to: adm-zip@0.6.1
- **N24** — `legal/upstream-notices/717fc62da032/LICENSE_PDFJS_OPENJPEG` — 1,285 B — SHA-256 `717fc62da03292dbb4dd0c8280bd4ce7bb8550dcf31d772bc93455fb50313425` — applies to: pdfjs-dist@6.5.438
- **N25** — `legal/upstream-notices/7fdaed3d938f/LICENSE_PDFJS_QUICKJS` — 1,075 B — SHA-256 `7fdaed3d938f3dfce7189db07e74773c23789143a55db81a95d09dcbfda267b0` — applies to: pdfjs-dist@6.5.438
- **N26** — `legal/upstream-notices/8802fecf9da4/LICENSE` — 1,075 B — SHA-256 `8802fecf9da4367bc23bcf20b21cc143785fc6c92b152f3fa7fbe6ce08d344d6` — applies to: @napi-rs/canvas-win32-x64-msvc@1.0.11, @napi-rs/canvas@1.0.11
- **N27** — `legal/upstream-notices/9e66b7f1b934/LICENSE_JBIG2` — 12,862 B — SHA-256 `9e66b7f1b934a28b37f3bc4dac97915de1674271e79a0a88182a18ed9731b4d1` — applies to: pdfjs-dist@6.5.438
- **N28** — `legal/upstream-notices/a6af136f3e15/LICENSE_OPENJPEG` — 2,112 B — SHA-256 `a6af136f3e15038a666b61f376612a07d9a4e48cb7c01adbf3e33b3f14ab49b6` — applies to: pdfjs-dist@6.5.438
- **N29** — `legal/upstream-notices/aa92ab5a4729/LICENSE` — 2,080 B — SHA-256 `aa92ab5a472974865a96fd4a4e9c13bb41bf6fe1b309cb6b8da48bc9e19839a2` — applies to: pdfjs-dist@6.5.438
- **N30** — `legal/upstream-notices/aad3cce09842/LICENSE_PDFJS_JBIG2` — 555 B — SHA-256 `aad3cce09842e00e9e11ad5e8fef8cc02fbc3a3768fe2f007443b9cee37aaee5` — applies to: pdfjs-dist@6.5.438
- **N31** — `legal/upstream-notices/ab919430421c/LICENSE` — 1,113 B — SHA-256 `ab919430421c2e244dbb8694d70916eae16235b75c0ea07e9a6c67cd4265c954` — applies to: pdfmake@0.3.16
- **N32** — `legal/upstream-notices/acfaf437865d/LICENSE` — 1,081 B — SHA-256 `acfaf437865d82f0fa9b9cdcae8b550bed8d011adaa5b42d973191caf99f62a8` — applies to: globalthis@1.0.4
- **N33** — `legal/upstream-notices/b41d08bc3624/LICENSE` — 1,071 B — SHA-256 `b41d08bc3624d8c436fc80237d73ebb361985a67f4504bbcd703e5ca2b27254c` — applies to: define-data-property@1.1.4
- **N34** — `legal/upstream-notices/b578cdd23458/LICENSE_FOXIT` — 1,553 B — SHA-256 `b578cdd2345840ada550bd12519533812320d5f1d21cf4c1c7e1b1b0a31c98b7` — applies to: pdfjs-dist@6.5.438
- **N35** — `legal/upstream-notices/bdb26a2ec815/LICENSE` — 1,069 B — SHA-256 `bdb26a2ec815931ed6a38f3416362566204ee85ecdef96702b636402da4c75c3` — applies to: png-js@3.0.0
- **N36** — `legal/upstream-notices/c0df7f551401/LICENSE` — 1,077 B — SHA-256 `c0df7f551401f8f80197ff31bf69b8cd23727d127423403282514d242a3ab132` — applies to: restructure@3.0.2
- **N37** — `legal/upstream-notices/c71d239df917/LICENSE` — 11,357 B — SHA-256 `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4` — applies to: @techstark/opencv-js@5.0.0-release.1
- **N38** — `legal/upstream-notices/cf22b8198f08/LICENSE` — 1,077 B — SHA-256 `cf22b8198f0886a8d4626121579114f23141070e1fceab02ab3c1c361e163440` — applies to: fontkit@3.1.1, linebreak@2.2.0
- **N39** — `legal/upstream-notices/d2c4d5b3e115/LICENSE_LIBERATION` — 22,154 B — SHA-256 `d2c4d5b3e115a519cb58eb691aa64538397e2611f9ebe801392cf9667997e7dc` — applies to: pdfjs-dist@6.5.438
- **N40** — `legal/upstream-notices/d90bf0a089da/LICENSE` — 1,071 B — SHA-256 `d90bf0a089da4cf43d644ed240a0b3825dcdb705e64e38371d56995a4cc9e4c5` — applies to: gopd@1.2.0
- **N41** — `legal/upstream-notices/decc26c31188/LICENSE` — 1,073 B — SHA-256 `decc26c3118890c4ba02c4408d8561e0114c6e6eb95e22b4a78a0c674d1a5ae0` — applies to: xmldoc@2.0.3
- **N42** — `legal/upstream-notices/f36671a5487c/LICENSE` — 1,161 B — SHA-256 `f36671a5487c9c5050efacb58011c37c24c55a889803cb036cf9d9a6347c1e2d` — applies to: @noble/ciphers@2.5.0

## Required canonical licence texts

Required (6): `Apache-2.0`, `BSD-3-Clause`, `BlueOak-1.0.0`, `ISC`, `MIT`, `MPL-2.0`.
Optional/courtesy carried in this bundle: `CC0-1.0`.

## Source code

Some third-party components require corresponding source or source/relink materials. See `SOURCE-OFFERS.md` for the exact versions, immutable release tags and asset names.

## Licence texts

The full canonical texts and component-specific upstream notices are provided in `licenses/` and `upstream-notices/`; `THIRD-PARTY-LICENSES.txt` compiles them for convenient reading (very large third-party notice packs such as Chromium are kept as separate verbatim files).
