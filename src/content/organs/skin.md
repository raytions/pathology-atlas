---
id: skin
title: Skin
tagline: Cutaneous melanoma prognosis on TCGA-SKCM and pan-cancer cellular benchmarks.
featured: false
summary: >-
  Skin enters the atlas through cutaneous melanoma survival prediction on TCGA-SKCM alongside
  pan-cancer nuclear instance segmentation in PanNuke. Unlike clear-cut subtype classifiers,
  prognostic tasks on melanoma slides test whether representations capture tumour-infiltrating
  lymphocytes, growth pattern and cytologic atypia.
review_status: verified
last_verified: 2026-12-19
sources:
  - key: tcga-skcm-2015
    title: "The Cancer Genome Atlas Network. Genomic Classification of Cutaneous Melanoma. Cell 161, 1681-1696 (2015)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4580370/
    kind: paper
    accessed: 2026-12-19
  - key: gpfm-preprint
    title: "Ma J. et al. Towards A Generalizable Pathology Foundation Model via Unified Knowledge Distillation (arXiv 2407.18449 v1)"
    url: https://arxiv.org/abs/2407.18449v1
    kind: preprint
    accessed: 2026-12-19
---

Cutaneous melanoma is among the most aggressive skin cancers and a staple cohort in pan-cancer
prognosis benchmarks. Because **TCGA-SKCM** combines primary cutaneous lesions and metastatic
samples across many contributing centres, survival models must cope with broad clinical and
morphological heterogeneity.

At the cell level, skin tissue is also one of the 19 organ categories annotated in **PanNuke**,
linking cutaneous histology to pan-cancer nuclear segmentation and cell-typing benchmarks.
Before comparing C-index scores on TCGA-SKCM across foundation models, check whether the encoder
itself was pretrained on TCGA-SKCM slides and whether primary and metastatic samples were separated.
