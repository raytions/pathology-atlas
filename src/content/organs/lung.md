---
id: lung
title: Lung
tagline: LUAD vs LUSC subtyping on TCGA diagnostic slides, with CPTAC as the usual external test.
featured: false
summary: >-
  Lung enters the atlas through non-small cell lung cancer subtyping. Papers train on the TCGA-LUAD
  and TCGA-LUSC diagnostic slides and, when they test externally, use the CPTAC lung collections, so
  the same four public cohorts recur across slide classifiers and pathology encoders.
review_status: verified
last_verified: 2026-11-28
sources:
  - key: clam-paper
    title: "Lu et al. Data-efficient and weakly supervised computational pathology on whole-slide images. Nat Biomed Eng 5, 555-570 (2021)"
    url: https://www.nature.com/articles/s41551-020-00682-w
    kind: paper
    accessed: 2026-11-28
  - key: uni-preprint
    title: "Chen et al. A general-purpose self-supervised model for computational pathology. arXiv 2308.15474v1 (2023)"
    url: https://arxiv.org/abs/2308.15474v1
    kind: preprint
    accessed: 2026-11-28
---

Telling lung adenocarcinoma (LUAD) from lung squamous cell carcinoma (LUSC) on one H&E slide is the
binary task most slide-level papers report. Recorded methods reach AUCs above 0.95 on TCGA, so the
informative differences are in how well a model holds up on another cohort.

The public slides come from two programmes. **TCGA** releases one or more FFPE diagnostic slides per
patient, open on the Genomic Data Commons, plus frozen sections that most papers leave out. **CPTAC**
releases tumour and normal slides from a different set of patients on The Cancer Imaging Archive. A common
protocol trains on TCGA and tests on CPTAC; some papers instead pool the two.

Before comparing numbers, check how the paper built its cohort: which slide types it kept, whether it
split by patient, and whether TCGA was also in the encoder's pretraining data. Several encoders here
(Phikon, Phikon-v2) were pretrained on these same TCGA projects.
