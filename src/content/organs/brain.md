---
id: brain
title: Brain
tagline: Many-class brain tumour subtyping on EBRAINS, and IDH status from TCGA to EBRAINS.
featured: false
summary: >-
  Brain enters the atlas through two slide-level tasks: classifying a tumour into one of many WHO
  types on the EBRAINS Digital Brain Tumour Atlas, and predicting IDH mutation in diffuse glioma,
  usually trained on TCGA-GBM and TCGA-LGG and tested on EBRAINS.
review_status: verified
last_verified: 2026-11-28
sources:
  - key: dbta-paper
    title: "Roetzer-Pejrimovsky et al. The Digital Brain Tumour Atlas, an open histopathology resource. Sci Data 9, 55 (2022)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8847577/
    kind: paper
    accessed: 2026-11-28
  - key: uni-preprint
    title: "Chen et al. A general-purpose self-supervised model for computational pathology. arXiv 2308.15474v1 (2023)"
    url: https://arxiv.org/abs/2308.15474v1
    kind: preprint
    accessed: 2026-11-28
---

Brain tumours are many and individually rare. The EBRAINS Digital Brain Tumour Atlas collects 3,115
slides of 126 types from one neuropathology archive, which makes it the standard test of whether a
slide model can tell apart dozens of classes, most of them seen only a few dozen times. Benchmarks keep
the classes with at least 30 slides and report both a coarse 12-class and a fine 30-class version.

**IDH status** is the second line. IDH mutation separates diffuse gliomas with very different outcomes,
and the usual protocol trains on TCGA glioblastoma and lower-grade glioma slides (pooled as
"TCGA-GBMLGG") and tests on the IDH-annotated subset of EBRAINS, a different country and scanner.

Access differs sharply between the two sources: the TCGA slides are open on the Genomic Data Commons,
while EBRAINS needs an account, an access request and a data use agreement that forbids passing the
data on.
