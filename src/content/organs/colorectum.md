---
id: colorectum
title: Colorectum
tagline: Tissue typing and polyp classification on patches, and MSI prediction on whole slides.
featured: false
summary: >-
  Colorectal pathology enters the atlas through two patch-level tasks and one slide-level biomarker
  task. Tissue-type classification uses NCT-CRC-HE-100K and CRC-VAL-HE-7K, released together as a
  training set and a test set from different patients; polyp classification uses MHIST; and
  slide-level MSI prediction trains on TCGA-COAD and TCGA-READ and tests on PAIP 2020 or CPTAC-COAD.
review_status: verified
last_verified: 2026-11-30
sources:
  - key: kather-msi-2019
    title: "Kather et al. Deep learning can predict microsatellite instability directly from histology in gastrointestinal cancer. Nat Med 25, 1054-1056 (2019)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7423299/
    kind: paper
    accessed: 2026-11-30
  - key: mhist-paper
    title: "Wei J. et al. A Petri Dish for Histopathology Image Analysis. AIME 2021 (arXiv 2101.12355 v2)"
    url: https://arxiv.org/abs/2101.12355v2
    kind: preprint
    accessed: 2026-11-28
  - key: zenodo-crc
    title: "Kather J. N., Halama N., Marx A. 100,000 histological images of human colorectal cancer and healthy tissue. Zenodo, v0.1 (2018)"
    url: https://doi.org/10.5281/zenodo.1214456
    kind: data-portal
    accessed: 2026-11-20
  - key: kather-paper
    title: "Kather J. N. et al. Predicting survival from colorectal cancer histology slides using deep learning: a retrospective multicenter study. PLoS Med 16, e1002730 (2019)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6345440/
    kind: paper
    accessed: 2026-11-20
---

Colorectal cancer tissue is a mosaic: tumour epithelium sits next to stroma, mucus, muscle,
lymphocytes, fat, debris and normal mucosa. Telling these apart on small patches is the first step
in many pipelines, for example to measure how much of a tumour is stroma before relating that to
outcome.

The two tissue-typing datasets (NCT-CRC-HE-100K and CRC-VAL-HE-7K) are tile collections, not slide
collections. Each released image is a
224 x 224 patch with one tissue label, cut from regions that a blinded observer outlined by hand. Treat
the larger set as training data and the smaller one as the external test set: they come from
different patients, and the release itself suggests that use.

Before comparing numbers across papers, check two things the cards below record: whether a model
used the colour-normalised or the unnormalised training images, and whether it reports balanced
accuracy, since the classes are only roughly balanced.

**Polyp classification** is a different question: is a colorectal polyp hyperplastic or a sessile
serrated adenoma, which needs earlier follow-up? MHIST packs it into 3,152 small patches with a fixed
train / test split. Its labels are majority votes of seven pathologists who often disagree, so the
ceiling on any score is lower than it looks, and the images cannot be traced back to slides or
patients.

**MSI prediction** works on whole slides: is the tumour microsatellite unstable? The common protocol
trains on the TCGA colon and rectum projects, usually pooled, and tests on a cohort from elsewhere:
PAIP 2020 from Korea or CPTAC-COAD. Small external cohorts (47 labelled PAIP cases) give wide
confidence intervals, so differences of a point or two between models rarely mean much.
