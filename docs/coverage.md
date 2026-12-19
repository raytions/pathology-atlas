# Coverage map

Status: **inventory and rollout log, not primary verification.** This document began as a bounded
2026-11-20 candidate scan (`main` at `e8c816c`, 30 deduplicated candidates) and tracks subsequent
content batches at the bottom. Entries marked **published** below now live as `review_status: verified`
files under `src/content/` (currently **9 organs, 13 diseases, 27 tasks, 41 datasets and 35 methods**);
unverified rows remain discovery notes only.

- Initial snapshot date: 2026-11-20 (`main` at `e8c816c`, 30 deduplicated candidates)
- Latest audit update: 2026-12-19 (9 organs · 13 diseases · 27 tasks · 41 datasets · 35 methods public)

## How to read this file

- **Discovery source** is where we first saw the candidate. Lists are discovery only; they are never
  the evidence for scale, access terms, annotation granularity or method relations.
- **Primary source** is the original release / paper / model card we found. "Listed, not opened" means
  the link comes from a list and has not been checked yet.
- **Action**: `reuse` (already covered), `extend` (add facts or relations to an existing entry),
  `add` (new entry), `verify` (needs primary-source work before drafting), `defer` (out of scope for now).
- Deduplication: papers by DOI / arXiv ID, datasets by original release identifier and version, models
  by official model card or project. Mirrors are not new datasets. Subsets or versions that need their
  own description (for example NCT-CRC-HE-100K vs CRC-VAL-HE-7K, both in one Zenodo record) stay separate.

Discovery-source codes:

| Code | List | Notes |
| --- | --- | --- |
| AP | [open-pathology/awesome-pathology](https://github.com/open-pathology/awesome-pathology) (CC0, pushed 2026-02-11) | Datasets, challenges, models, tools |
| OML | [openmedlab/Awesome-Medical-Dataset](https://github.com/openmedlab/Awesome-Medical-Dataset) (pushed 2026-10-02) | Per-dataset pages with aliases and entry links |
| AI4DP | [lingxitong/Awesome-AI4DigitalPathology](https://github.com/lingxitong/Awesome-AI4DigitalPathology) (Apache-2.0, pushed 2026-10-29) | Papers, foundation models, benchmarks |

## 1. Baseline coverage at initial scan (`main` at `e8c816c`, 2026-11-20)

Historical snapshot before batches #3–#15 (see the dated batch sections below for the 7 organs,
28 datasets and 23 methods now published). Public entries are `review_status: verified`; pending
entries stay in the repository and are filtered out of every page.

| Organ | Disease | Task (scope) | Datasets | Methods with recorded relations |
| --- | --- | --- | --- | --- |
| prostate | prostate-adenocarcinoma | gleason-grading (specific) | panda; sicapv2 *(draft)* | uni → panda (evaluation) |
| breast | breast-cancer-nodal-metastasis | lymph-node-metastasis-detection (specific) | camelyon16, camelyon17 | clam, transmil, uni (evaluation) |
| breast | breast-cancer-nodal-metastasis | pn-staging (specific) | camelyon17 | none recorded |
| breast | breast-lesions | breast-lesion-subtyping (specific) | bracs | uni (evaluation) |
| any | any | wsi-classification, roi-classification, representation-learning (general families) | none (families) | abmil, clam, transmil, uni by task family |

Pending: `sicapv2` (draft), `conch` (needs-review).

Visible gaps at the time of this scan: no colorectal, lung, kidney, skin or other organ; no nucleus /
cell-level task; no cross-organ datasets (TCGA, PanNuke, MoNuSeg); only one general-purpose
foundation model (UNI) is public. *Update 2026-11-21:* colorectum is now published (see the
Colorectum section at the end); lung, kidney, skin, cell-level tasks and cross-organ datasets are
still missing.

### Structural gaps found during the scan (not fixed in this pass)

These limit what can be written accurately with the current schema. They are recorded here instead of
being forced into nearby fields.

1. **Resolved in #4: `patch-label` added to `ANNOTATION_GRANULARITY`.** Previously, tile datasets whose released unit is a
   fixed-size patch with one class label (NCT-CRC-HE-100K, CRC-VAL-HE-7K, MHIST, PCam) cannot be
   described accurately: `roi-label` means a label on a variable-size region of interest, and
   `region-mask` implies released masks.
2. **Resolved 2026-12-19: segmentation & instance outputs added to `OUTPUT_GRANULARITY` and `ANNOTATION_GRANULARITY`.**
   `OUTPUT_GRANULARITY` now includes `pixel-mask` and `instance-mask` (alongside `slide-embedding`
   added 2026-11-24), and `ANNOTATION_GRANULARITY` includes `instance-mask`, unblocking nucleus
   segmentation datasets and methods (PanNuke, Lizard, HoVer-Net, CellViT).
3. **Resolved 2026-12-19: vision-language outputs and model lineage added.** `OUTPUT_GRANULARITY`
   now includes `text-embedding`, `zero-shot-label` and `report-text`; methods support sourced
   `related_methods` (`supersedes`, `distilled-from`, `uses-encoder`, `variant-of`, `related-to`),
   and datasets support sourced `derived_from` (used by `pcam` and `camelyon17-wilds`).
4. **Benchmarks / evaluation frameworks** (kaiko-ai eva, Patho-Bench, THUNDER) are neither datasets
   nor methods. There is no resource type for an evaluation protocol that reuses other datasets.
5. **Verified entries cannot link to pending ones.** A relation from a verified method (e.g. UNI) to a
   new draft dataset fails validation, so such relations can only be added when the dataset is
   promoted. Candidate relations of this kind are listed in PR bodies, not in content.
6. **Conflicting source numbers** have no field. They go in `reviewer_notes` and PR text.

## 2. Candidates (deduplicated, capped at 30)

| # | Name | Type | Organ / task | Discovery | Primary source | Action | Evidence still missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | SICAPv2 (**published in #3**) | Dataset | Prostate / Gleason grading (biopsy) + Gleason pattern classification (patch) | OML, AI4DP | [Mendeley Data 10.17632/9xxm58dvs3](https://data.mendeley.com/datasets/9xxm58dvs3/2) (v1 2020-07-20, v2 2020-10-22, CC BY 4.0); paper [10.1016/j.cmpb.2020.105637](https://doi.org/10.1016/j.cmpb.2020.105637), preprint [arXiv 2105.10490](https://arxiv.org/abs/2105.10490) | extend (existing draft) | Slide count conflicts inside the paper (abstract 182 WSIs vs body 155 biopsies); per-class patch totals in the text differ from Table 3. Changes between Mendeley v1 and v2 undocumented. |
| 2 | CONCH (**published in #3**) | Model (vision-language) | Cross-organ / representation learning, ROI + slide classification | AP, AI4DP | [Nat Med 10.1038/s41591-024-02856-4](https://www.nature.com/articles/s41591-024-02856-4); [arXiv 2307.12914](https://arxiv.org/abs/2307.12914); [HF model card](https://huggingface.co/MahmoodLab/CONCH) | extend (existing needs-review) | Exact SICAP / CRC100k versions used are not named by release DOI; Nat Med table numbering vs arXiv numbering not cross-checked. |
| 3 | NCT-CRC-HE-100K (+ NONORM variant) | Dataset | Colorectal / tissue-type classification | AP, OML, AI4DP | [Zenodo 10.5281/zenodo.1214456](https://doi.org/10.5281/zenodo.1214456) (v0.1, 2018-04-07, CC BY 4.0) | **published** (after #8) | Zenodo says 86 *slides*; OML page says 86 *patients* and lists DEB = 1,512 with 11.5 % share (inconsistent). Primary paper (Kather et al., PLoS Med 2019) not yet opened. |
| 4 | CRC-VAL-HE-7K | Dataset (separate release in the same Zenodo record) | Colorectal / tissue-type classification | Zenodo record, eva docs | Same Zenodo record; 7,180 patches from 50 patients per Zenodo | **published** (after #8) | CONCH describes "CRC100k" as tiles from 50 patients, mixing the two releases. eva uses 100K as train and 7K as validation: a project protocol, not an official split. |
| 5 | MHIST (**published**) | Dataset | Colorectal polyps / HP vs SSA classification | AP, OML, AI4DP | [bmirds.github.io/MHIST](https://bmirds.github.io/MHIST/); [arXiv 2101.12355](https://arxiv.org/abs/2101.12355) | **published** (2026-11-28) | Research Use Agreement read (non-commercial, no redistribution, no derivative works); paper Table 1 gives the fixed 2,175 / 977 split. |
| 6 | Lizard (**published**) | Dataset | Colorectal / nucleus segmentation + classification | AI4DP | [ICCVW 2021 paper](https://openaccess.thecvf.com/content/ICCV2021W/CDPath/html/Graham_Lizard_A_Large-Scale_Dataset_for_Colonic_Nuclear_Instance_Segmentation_and_ICCVW_2021_paper.html) | **published** (2026-12-19) | 291 colon ROIs, 495,179 nuclei across 6 classes; Warwick download page gated behind institutional login so access/terms stay unverified. |
| 7 | CoNIC 2022 | Challenge / dataset release derived from Lizard | Colorectal / nucleus segmentation, classification, counting | AP, OML, AI4DP | [conic-challenge.grand-challenge.org](https://conic-challenge.grand-challenge.org/) (fetch returned 403) | verify | Relationship to Lizard (patch release vs original regions, hidden test data), challenge paper. Keep separate from tissue and polyp classification. AI4DP's linked "MedIA 2022" paper not checked. |
| 8 | BACH (ICIAR 2018) (**published**) | Dataset / challenge | Breast / 4-class microscopy classification (Part A) + WSI segmentation (Part B) | AP, OML (as two tasks), AI4DP | [MedIA paper S1361841518307941](https://www.sciencedirect.com/science/article/abs/pii/S1361841518307941) (DOI [10.1016/j.media.2019.05.010](https://doi.org/10.1016/j.media.2019.05.010), [arXiv 1808.04277](https://arxiv.org/abs/1808.04277)); [challenge site](https://iciar2018-challenge.grand-challenge.org/) | **published** (2026-11-28) | Catalogued as one entry covering Part A (`roi` + `roi-label`, 400 / 100 images) and Part B (`wsi` + `region-mask`, 30 / 10 WSIs), CC BY-NC-ND 4.0 via Zenodo 3632035. |
| 9 | Gleason2019 (**published**) | Challenge dataset | Prostate / pixel-level Gleason annotation on TMA cores | AP, OML | [gleason2019.grand-challenge.org](https://gleason2019.grand-challenge.org/) | **published** (2026-12-19) | `tma` + `pixel-mask`, 6-pathologist Maps 1-6, no redistribution; exact core count kept unverified pending archive inspection. |
| 10 | AGGC 2022 | Challenge dataset | Prostate / WSI Gleason pattern segmentation | OML, AI4DP | [aggc22.grand-challenge.org](https://aggc22.grand-challenge.org/) (listed) | verify | The UNI paper describes the AGGC publication as pending; licence and access unknown. |
| 11 | PatchCamelyon (PCam) (**published**) | Derived dataset | Breast lymph node / patch metastasis classification | AP, OML, AI4DP | [github.com/basveeling/pcam](https://github.com/basveeling/pcam) | **published** (2026-11-28) | Derived from CAMELYON16 (327,680 96 x 96 tiles, CC0). |
| 12 | BCNB (**published**) | Dataset | Breast / core-needle biopsy WSIs | AP, AI4DP | [bcnb.grand-challenge.org](https://bcnb.grand-challenge.org/) / [project site](https://bupt-ai-cz.github.io/BCNB/) | **published** (2026-11-28) | 1,058 patients / WSIs; custom non-commercial terms; receptor status and axillary nodal status tasks. |
| 13 | TIGER | Challenge dataset | Breast / TIL segmentation and scoring | AP, AI4DP | [tiger.grand-challenge.org](https://tiger.grand-challenge.org/) (listed) | verify | Needs a TIL task; segmentation side blocked by gap 2. |
| 14 | UniToPatho (**published**) | Dataset | Colorectal polyps / polyp type + dysplasia grading | AP, AI4DP | [github.com/EIDOSLAB/UNITOPATHO](https://github.com/EIDOSLAB/UNITOPATHO/), [arXiv 2101.09991](https://arxiv.org/abs/2101.09991v2) | **published** (2026-12-19) | 9,536 patches from 292 WSIs/patients, 6 classes, 70:30 split, IEEE DataPort Open Access; GPFM and CONCH evaluations linked. |
| 15 | PanNuke (**published**) | Dataset | Cross-organ / nucleus segmentation + classification | AP, OML | [Warwick TIA PanNuke page](https://warwick.ac.uk/fac/cross_fac/tia/data/pannuke/) | **published** (2026-12-19) | 19 tissue types, 3 official folds, CC BY-NC-SA 4.0; HoVer-Net and CellViT evaluations linked. |
| 16 | MoNuSeg | Dataset / challenge | Cross-organ / nucleus segmentation | AP, AI4DP | [TMI 2020 (IEEE 8880654)](https://ieeexplore.ieee.org/document/8880654) (listed) | defer | Segmentation methods blocked by gap 2. |
| 17 | TCGA diagnostic WSIs (**11 projects published**) | Cross-organ data source | Many organs / many tasks | AP, AI4DP | [GDC portal](https://portal.gdc.cancer.gov/) | **published** (per project) | Catalogued per project (`tcga-brca`, `tcga-coad`, `tcga-gbm`, `tcga-kich`, `tcga-kirc`, `tcga-kirp`, `tcga-lgg`, `tcga-luad`, `tcga-lusc`, `tcga-read`, `tcga-stad`); more organs pending. |
| 18 | UNI2-h (**published in #5**) | Model | Cross-organ / representation learning | AP, AI4DP | [HF MahmoodLab/UNI2-h](https://huggingface.co/MahmoodLab/UNI2-h) (listed; also named in the UNI repo) | **published** | Separate entry from UNI; evaluated via UNI README and third-party eva tables. |
| 19 | Virchow (**published in #5**) | Model | Cross-organ / representation learning | AP, AI4DP | [Nat Med 10.1038/s41591-024-03141-0](https://www.nature.com/articles/s41591-024-03141-0) | **published** | Model card access terms and evaluated datasets checked. |
| 20 | Virchow2 (**published in #5**) | Model (separate from Virchow) | Cross-organ / representation learning | AI4DP | [arXiv 2408.00738](https://arxiv.org/abs/2408.00738v3) | **published** | Separate from Virchow; institutional email gating and table locations checked. |
| 21 | Prov-GigaPath (**published**) | Model (tile + slide encoder) | Cross-organ / representation learning, slide encoding | AP, AI4DP | [Nature 10.1038/s41586-024-07441-w](https://www.nature.com/articles/s41586-024-07441-w) | **published** | Tile + LongNet slide encoder; Apache 2.0 gated weights. |
| 22 | Phikon / Phikon-v2 (**both published**) | Models (two entries) | Cross-organ / representation learning | AP, AI4DP | Phikon: [medRxiv 10.1101/2023.07.21.23292757](https://doi.org/10.1101/2023.07.21.23292757) (the AI4DP link to arXiv 2309.16864 is a wrong citation: that ID is an unrelated mathematics paper); Phikon-v2: [arXiv 2409.09173v1](https://arxiv.org/abs/2409.09173v1) | **published** | Separate entries; Owkin non-commercial licence; TCGA / PAIP evaluations recorded. |
| 23 | CTransPath (vs TransPath) (**published**) | Model | Cross-organ / representation learning | AI4DP (CTransPath), AP (TransPath repo) | [MedIA S1361841522002043](https://www.sciencedirect.com/science/article/abs/pii/S1361841522002043) | **published** | CTransPath catalogued separately from TransPath (shared GitHub repo). |
| 24 | H-optimus-0 (**published**) | Model | Cross-organ / representation learning | AP, AI4DP | [HF bioptimus/H-optimus-0](https://huggingface.co/bioptimus/H-optimus-0) | **published** | Apache 2.0 gated weights; H-optimus-1 and H0-mini also catalogued as separate entries. |
| 25 | PLIP (**published**) | Model (vision-language) | Cross-organ | AI4DP | [Nat Med 10.1038/s41591-023-02504-3](https://www.nature.com/articles/s41591-023-02504-3) | **published** | Vision-language tile encoder; text/retrieval outputs still noted under gap 3. |
| 26 | HIPT (**published**) | Model (hierarchical slide encoder) | Cross-organ / slide classification | AP, AI4DP | [arXiv 2206.02647v1](https://arxiv.org/abs/2206.02647v1) | **published** | TCGA pretraining and subtyping relations recorded. |
| 27 | TITAN (**published**) | Model (slide foundation model) | Cross-organ | AP | [github.com/mahmoodlab/TITAN](https://github.com/mahmoodlab/TITAN/) | **published** | Multimodal whole-slide encoder (Nat Med 2025); THREADS also catalogued. |
| 28 | HoVer-Net (**published**) | Method | Cross-organ / nucleus segmentation + classification | AP | [MedIA 58, 101563 (2019)](https://doi.org/10.1016/j.media.2019.101563) | **published** (2026-12-19) | MIT code/weights; PanNuke and Lizard evaluations linked (alongside CellViT). |
| 29 | Kather et al. 2019 CRC CNN (**published**) | Method / paper | Colorectal / tissue classification, survival | Zenodo record, CONCH refs | PLoS Med 16, e1002730 (2019); weights Zenodo 10.5281/zenodo.1420524; code github.com/jnkather/deep-stroma-histology | **published** as `kather2019-vgg19` (2026-11-28) | Fine-tuning on NCT-CRC-HE-100K and evaluation on CRC-VAL-HE-7K (94.3% accuracy, Results and Fig 2B). |
| 30 | kaiko-ai eva (CRC protocol) | Evaluation framework | Cross-organ benchmark protocols | AP, AI4DP | [eva CRC docs](https://kaiko-ai.github.io/eva/main/datasets/crc/) | defer, **gap 4** | A project protocol (100K train / 7K val), not an official split, and not evidence that any model reported a result. |

### Discovery-source issues noticed (do not copy into content)

- OML NCT-CRC-HE-100K page: "86 patients" (Zenodo: 86 slides); DEB count 1,512 printed with an 11.5 %
  share; release date shown as 2008-04 (Zenodo: 2018-04-07).
- OML PANDA row: description and link belong to Gleason2019 (331 cases).
- AI4DP labels the BRACS paper "Sci Data 2022"; the version we verified is the arXiv preprint, and the
  journal record has not been opened. AI4DP labels SICAPv2's paper "JBHI 2020"; the Mendeley record
  names the CMPB 2020 paper, while CONCH cites the JBHI 2021 paper for SICAP.
- CONCH describes CRC100k as tiles "from 50 patients"; per Zenodo that number belongs to CRC-VAL-HE-7K.

## 3. Recommended next batches

| Batch | Scope | Value for researchers | Evidence status | Depends on |
| --- | --- | --- | --- | --- |
| A. Prostate Gleason, ROI level (**published in #3**) | Complete `sicapv2`, add task `gleason-pattern-classification`, complete `conch` with its SICAP evaluation | Gives the existing prostate topic a patch-level Gleason route: prostate → Gleason pattern classification → SICAPv2 → CONCH (evaluation, located in tables) | Sufficient for draft entries: Mendeley record, CMPB preprint, CONCH paper tables, CONCH model card. Two numeric conflicts are kept out of scale fields. | None |
| B. Colorectal tissue + polyp classification (**tissue path published after #8; polyp path and Kather VGG19 in draft**) | NCT-CRC-HE-100K, CRC-VAL-HE-7K (separate), MHIST, Kather 2019; CONCH and UNI relations to them | Most-used colorectal benchmarks; enables a colorectal topic | Zenodo and MHIST pages checked; Kather 2019 and MHIST paper not yet opened | Vocabulary done in #4; still needs organ / disease entries for colorectum |
| C. Cross-organ foundation models (**first four published in #5**; H-optimus-0, H0-mini, Prov-GigaPath and Phikon published after #8; colorectal relations added) | UNI2-h, Virchow, Virchow2, Prov-GigaPath, Phikon(-v2), H-optimus-0, each with relations only to catalogued datasets | Lets researchers compare encoders by access terms and by where they were actually evaluated | Model cards listed, papers not opened; relations need table-level checks | Benefits from B (more catalogued datasets to relate to); gap 5 means relations to draft datasets wait for promotion |

Model discovery continues in [`docs/inbox/`](./inbox/README.md).

Further out: a nucleus-level batch (Lizard / CoNIC, PanNuke, HoVer-Net) needs gap 2 resolved first.

## Colorectum (second organ topic, published 2026-11-20)

Published together with the four models from #8: organ `colorectum`, disease `colorectal-cancer`,
task `colorectal-tissue-classification`, datasets `nct-crc-he-100k` and `crc-val-he-7k`, and
`evaluation` relations from CONCH (arXiv v2 Tables 6, 13, 19), UNI (arXiv v1 Extended Data
Table 27) and H0-mini (Table 1, eva protocol) to CRC-VAL-HE-7K.

Open items, not filled in on purpose:

- CRC-VAL-HE-7K patient and slide counts: Zenodo says 50 patients, Kather et al. 2019 say 25
  slides / 25 patients, the UNI preprint says 50 WSIs.
- H-optimus-0 has no colorectal relation: its README describes the 7,180-image test set as coming
  from TCGA-COAD / READ, in normalised and unnormalised variants, which conflicts with the release.
- CONCH does not say which NCT-CRC-HE-100K variant its linear probe used.
- Kather et al. 2019 VGG19 is now catalogued as the draft method `kather2019-vgg19` (see below).
- Papers read "NCT-CRC-HE-100K-NONORM" differently: Zenodo and UNI treat it as an unnormalised
  training set, while Virchow describes it as a normalised training set with an unnormalised test
  set. Relations should name the variant only where the paper does.

## Colorectum: still in draft (2026-11-21)

Not public. These need a human review before they are moved to verified:

- `colorectal-polyp-classification` (task), `colorectal-polyps` (disease) and `mhist` (dataset).
  This is a second colorectal path, separate from nine-class tissue classification.
- `kather2019-vgg19` (method): fine-tuning on NCT-CRC-HE-100K and evaluation on CRC-VAL-HE-7K.

Still missing or open:

- MHIST has no method relations yet. Results are reported by H-optimus-0 (README tile-level table),
  H0-mini (Table 1, eva mapping), Virchow2 (arXiv v3 Table 2) and Virchow (exact table not yet
  located). These models are verified, and a verified entry cannot link to a draft, so the
  relations are added only when MHIST is verified. The list is kept in `mhist` reviewer notes.
- MHIST: the paper does not say whether the train / test split keeps patients or slides apart.
  The agreement bans derivative works, and someone should read that clause before publishing.
- Other polyp datasets (UniToPatho, row 14) are not started.
- H0-mini relations rely on the eva task mapping. The paper names no eva version; its "MonaiDiceScore"
  metric name narrows it to eva 0.1.7, 0.1.8 or main between 2024-12-09 and 2025-01-27.
- `OUTPUT_GRANULARITY` now has `patch-label` (patch-level prediction); `kather2019-vgg19` uses it.

## Lung and kidney (published 2026-11-28)

One entry per GDC / TCIA project: `tcga-luad`, `tcga-lusc`, `tcga-kirc`, `tcga-kirp`, `tcga-kich`
(counts from GDC Data Release 46.0), `cptac-luad`, `cptac-lscc`, `cptac-ccrcc` (TCIA versions 13, 15, 14).
New organs `lung`, `kidney`; diseases `non-small-cell-lung-cancer`, `renal-cell-carcinoma`; tasks
`nsclc-subtyping`, `rcc-subtyping`. Relations added to UNI, CONCH, CLAM, TransMIL, TITAN (evaluation),
THREADS, Phikon-v2, H-optimus-0 (training cohort only, recorded as fine-tuning), Phikon and Phikon-v2
(pretraining). No relation found for ABMIL, UNI2-h, Virchow, Virchow2, Prov-GigaPath, H0-mini.

Open points:
- CLAM and TITAN do not name the CPTAC collections or TCGA projects; the mapping is inferred from class
  labels and noted on each relation.
- CPTAC-CCRCC is clear cell only. UNI and TITAN score it pooled with the in-house DHMC cohort; the
  relation is recorded with that note.
- H0-mini was trained on "the same dataset" as Phikon (TCGA), but its paper gives no project list, so no
  pretraining relation is recorded.
- The UNI Nature Medicine main text attributes RCC numbers to NSCLC subtyping (Supplementary Table 23);
  relations cite arXiv v1 Extended Data Tables 15-16 instead.
- Not recorded (other tasks): mutation, survival and retrieval tasks on these projects in TITAN,
  THREADS, Prov-GigaPath and CONCH.


## Breast completion (published 2026-11-28)

New datasets `bcnb`, `bach`, `pcam`, `tcga-brca` (GDC Data Release 46.0); disease
`invasive-breast-carcinoma`; tasks `breast-carcinoma-subtyping` (IDC vs ILC), `breast-receptor-status`
(ER / PR / HER2 from H&E), `aln-metastasis-prediction` (nodal status from the primary biopsy).
`lymph-node-metastasis-detection` now also sits under `roi-classification` so patch-level PCam fits.

Relations: UNI and H0-mini on BACH; Virchow, Virchow2 and H0-mini on PCam; CONCH, Phikon and TITAN on
TCGA-BRCA IDC vs ILC; TITAN on TCGA-BRCA and BCNB receptor status; Phikon-v2 and THREADS on BCNB
(external test after TCGA-BRCA training); TCGA-BRCA as training cohort only for Phikon-v2, THREADS,
H-optimus-0 and H0-mini; Phikon and Phikon-v2 pretraining on TCGA-BRCA.

Open points:
- No catalogued method reports `aln-metastasis-prediction` on BCNB yet.
- Third-party benchmark rows (Phikon-v2 Table 2, H0-mini Table 1, Virchow2 Table 2) give results for
  other encoders (e.g. UNI on BCNB, UNI2-h on BACH / PCam). Not recorded: relations cite the method's own
  sources unless no own source exists for that use (as with H-optimus-0 on TCGA kidney).
- PCam meta CSVs repeat (slide, x, y) coordinates within splits; counted by the editors, not stated by
  the authors.
- THREADS lists 1,124 TCGA breast slides in its pretraining table without naming the project; no
  pretraining relation recorded.

## Model batch 3 (published 2026-11-28)

New method entries: `ctranspath`, `hipt`, `plip`, `musk`, `h-optimus-1`, `path-foundation`.

- CTransPath: CAMELYON16, TCGA-NSCLC and TCGA-RCC (Table 7, CLAM-SB head), CRC-VAL-HE-7K (Table 5). Read
  from a publisher-typeset PDF copy; the ScienceDirect page was not reachable.
- HIPT: pretraining on TCGA-BRCA, LUAD+LUSC and KIRC/KIRP/KICH (Appendix Table 3, combined rows);
  subtyping on the same projects (Table 1, 10-fold CV, pretraining overlap); CRC-100K K-NN (split not
  stated).
- PLIP: CRC-VAL-HE-7K zero-shot and linear probe (supplement Tables 4-5).
- MUSK: PCam, CRC-VAL-HE-7K, SICAPv2, BRACS (supplement Tables 4-6), BCNB receptor status (Table 7).
  Its supplement writes BRACS as "BRCAS".
- H-optimus-1: evidence is the Bioptimus launch note (no paper with tables); MHIST result kept in
  reviewer notes until MHIST is reviewed.
- Path Foundation: ER status on held-out TCGA-BRCA cases (Table 5). Its "CAMELYON16" patch task mixes
  in non-challenge slides and its 32 pretraining TCGA studies are not listed, so neither is recorded.

Inbox note: `docs/inbox/2026-11-20.md` links MUSK with a wrong DOI; the correct one is
10.1038/s41586-024-08378-w.

## Review, third-party evidence and brain (published 2026-11-28)

- MHIST, colorectal polyps, polyp classification and Kather 2019 VGG19 re-checked and verified. MHIST
  gains evaluations from H-optimus-0, H-optimus-1, Virchow, Virchow2 and H0-mini.
- Third-party rule (CONTRIBUTING.md): a benchmark table from another paper may evidence a relation
  only when the method's own sources report nothing on that dataset; the note starts "Third-party
  result". 47 relations added from H0-mini Table 1, Virchow2 Table 2 and Phikon-v2 Table 2.
- Brain: organ `brain`, diseases `cns-tumours`, `diffuse-glioma`; tasks `brain-tumour-subtyping`,
  `glioma-idh-status`; datasets `ebrains` (controlled access, DUA), `tcga-gbm`, `tcga-lgg`. Relations
  for UNI, UNI2-h, CONCH, TITAN, THREADS, MUSK (evaluation), THREADS (TCGA training cohort), HIPT and
  Phikon-v2 (pretraining).

Open points:
- Phikon-v2 Table 2 labels its EBRAINS column "IDH1" but describes a 5-class histomolecular subtyping
  task; neither its own nor the third-party EBRAINS rows are recorded.
- Further third-party EBRAINS results exist in the UNI and CONCH READMEs and MUSK Supplementary Table 7
  for models whose YAML does not cite those sources; not added.
- MUSK's EBRAINS IDH result fuses clinical text with the image features.

## MSI prediction and stomach (published 2026-11-30)

Organ `stomach`, disease `gastric-cancer`, task `msi-status` (colorectum and stomach); datasets
`tcga-coad`, `tcga-read`, `tcga-stad` (GDC Data Release 46.0), `paip2020` (CC BY-NC per the challenge
rules, but access now runs through a stricter data use agreement), `cptac-coad` (TCIA Version 1).
Relations: H-optimus-0, H-optimus-1, Phikon, Phikon-v2, TITAN, Path Foundation (evaluation or training
cohort), Phikon, Phikon-v2, HIPT (pretraining), and Phikon-v2 Table 2 PAIP results for seven other
encoders as third-party.

Open points:
- UNI evaluates on Kather's TCGA-CRC-DX MSI tile set (Zenodo 3832231) and UNI2-h reports a "Kather MSI"
  column; derived tile sets are not catalogued, so neither is recorded against the TCGA projects.
- H-optimus-1's launch note has MSI results for many other encoders (PAIP 2020, CPTAC-COAD, TCGA-STAD);
  not used as third-party evidence because the note is an unversioned company blog post.
- TCGA MSI labels differ by source (GDC MSIsensor calls vs published molecular labels).
