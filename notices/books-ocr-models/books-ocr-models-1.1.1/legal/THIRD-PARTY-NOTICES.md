# Third-party software and licences — Books OCR models (PP-OCRv6 tiny defaults)

- **Product:** Books OCR models (PP-OCRv6 tiny defaults) HF b703cc4d45acb2fd6efa0f1de1abc2c6d2938730 (Books add-in receipt OCR (ppu-paddle-ocr 6.12.0, no options) -> Hugging Face model repository snowfluke/ppu-paddle-ocr-models at revision b703cc4d45acb2fd6efa0f1de1abc2c6d2938730)
- **Distribution:** Runtime-downloaded model files into ~/.cache/ppu-paddle-ocr on first receipt OCR use
- **Companion files:** full licence texts are in `THIRD-PARTY-LICENSES.txt` and `licenses/`; upstream notice packs are retained verbatim under `upstream-notices/`; source information is in `SOURCE-OFFERS.md`; machine-readable data is in `ATTRIBUTION.json`.

Only three default files are fetched by PaddleOcrService.initialize() with Books' options: detection/ort/PP-OCRv6_tiny_det.ort, recognition/ort/PP-OCRv6_tiny_rec.ort and recognition/ppocrv6_tiny_dict.txt. No layout, unwarping, orientation, table, Hebrew or formula model is downloaded.

**Placement:** These files are not inside the .jmadd. The model repository at the pinned revision is Apache-2.0; the formula model (separate MIT licence) is not used by Books and is excluded.

## Components and attribution

Licence expressions below are the exact audited expressions. Where a dual licence exists, the option relied on by this distribution is identified in the notes; the canonical texts required by the distribution are under `licenses/`. Alternate copyright lines found in upstream licence files are retained verbatim in `upstream-notices/`.

| Component | Version | Licence | Attribution | Upstream notices |
|---|---|---|---|---|
| ppu-paddle-ocr model files (PP-OCRv6 tiny/default presets and optional models) | Hugging Face revision b703cc4d45acb2fd6efa0f1de1abc2c6d2938730 | Apache-2.0 (PP-OCRv6 tiny defaults: PP-OCRv6_tiny_det.ort, PP-OCRv6_tiny_rec.ort, ppocrv6_tiny_dict.txt). Formula models are not downloaded by Books. | A1 | N2, N1 |

## Attribution statements

Each distinct attribution/copyright statement appears once and is referenced by ID in the table. No distinct statement is dropped.

- **A1** — PaddleOCR / PPU contributors *(components: ppu-paddle-ocr model files (PP-OCRv6 tiny/default presets and optional models)@Hugging Face revision b703cc4d45acb2fd6efa0f1de1abc2c6d2938730)*

## Upstream notice files retained verbatim

- **N1** — `legal/upstream-notices/6ce61c096d4d/README.md` — 24,356 B — SHA-256 `6ce61c096d4d312f26f195ab2b2caef9ced5115ee463d47a8555cf062feafab9` — applies to: ppu-paddle-ocr model files (PP-OCRv6 tiny/default presets and optional models)@Hugging Face revision b703cc4d45acb2fd6efa0f1de1abc2c6d2938730
- **N2** — `legal/upstream-notices/c71d239df917/LICENSE` — 11,357 B — SHA-256 `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4` — applies to: ppu-paddle-ocr model files (PP-OCRv6 tiny/default presets and optional models)@Hugging Face revision b703cc4d45acb2fd6efa0f1de1abc2c6d2938730

## Required canonical licence texts

Required (1): `Apache-2.0`.

## Source code

No third-party component in this package requires a source code offer. See `SOURCE-OFFERS.md`.

## Licence texts

The full canonical texts and component-specific upstream notices are provided in `licenses/` and `upstream-notices/`; `THIRD-PARTY-LICENSES.txt` compiles them for convenient reading (very large third-party notice packs such as Chromium are kept as separate verbatim files).
