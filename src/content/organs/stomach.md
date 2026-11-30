---
id: stomach
title: Stomach
tagline: MSI prediction on TCGA gastric adenocarcinoma, alongside colorectal cancer.
featured: false
summary: >-
  Stomach enters the atlas through microsatellite instability prediction on TCGA-STAD, the gastric
  counterpart of the colorectal MSI benchmarks.
review_status: verified
last_verified: 2026-11-30
sources:
  - key: kather-msi-2019
    title: "Kather et al. Deep learning can predict microsatellite instability directly from histology in gastrointestinal cancer. Nat Med 25, 1054-1056 (2019)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7423299/
    kind: paper
    accessed: 2026-11-30
  - key: tcga-stad-2014
    title: "The Cancer Genome Atlas Research Network. Comprehensive molecular characterization of gastric adenocarcinoma. Nature 513, 202-209 (2014)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4170219/
    kind: paper
    accessed: 2026-11-30
---

Microsatellite instability defines one of the four molecular subtypes of gastric adenocarcinoma in
TCGA, and MSI-high tumours respond differently to immunotherapy. Predicting it from the H&E slide is
the gastric task that appears most often in slide-level benchmarks, usually as a companion to the
colorectal version.

TCGA-STAD is the one public gastric cohort catalogued here. Its MSI labels come from molecular calls
on the sequencing data, not from a routine clinical test, and papers do not all use the same label
source, so compare positive-class counts before comparing scores.
