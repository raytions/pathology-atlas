---
id: kidney
title: Kidney
tagline: Three-way renal cell carcinoma subtyping on the TCGA kidney projects.
featured: false
summary: >-
  Kidney enters the atlas through renal cell carcinoma subtyping: clear cell, papillary and
  chromophobe, one TCGA project each. It is the usual multi-class companion to lung subtyping in
  slide-classification papers.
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

Renal cell carcinoma subtyping asks for one of three labels per slide: clear cell (TCGA-KIRC),
papillary (TCGA-KIRP) or chromophobe (TCGA-KICH). Papers combine the three TCGA projects into one
cohort of roughly 900 diagnostic slides. The classes are imbalanced, with clear cell the largest and
chromophobe the smallest, so balanced accuracy or macro AUC is the metric to look at.

External testing is harder than for lung. **CPTAC-CCRCC** contains clear cell tumours only, so it
cannot test three-way subtyping on its own; papers pool it with an in-house cohort that has all three
subtypes, and the pooled score is the only one reported. Read such results as "TCGA-trained, tested on
a mixed external set", not as a CPTAC result.

As with lung, check whether the encoder was pretrained on the TCGA kidney projects before reading a
TCGA cross-validation score as a generalisation result.
