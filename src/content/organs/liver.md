---
id: liver
title: Liver
tagline: Hepatocellular carcinoma prognosis on TCGA-LIHC and pan-cancer nuclear benchmarks.
featured: false
summary: >-
  Liver enters the atlas through hepatocellular carcinoma prognosis on TCGA-LIHC and pan-cancer
  nuclear instance segmentation in PanNuke. Public liver cohorts are widely included in pan-cancer
  pretraining corpora, so checking pretraining overlap is essential before reading cross-validation
  scores.
review_status: verified
last_verified: 2026-12-19
sources:
  - key: tcga-lihc-2017
    title: "The Cancer Genome Atlas Research Network. Comprehensive and Integrative Genomic Characterization of Hepatocellular Carcinoma. Cell 169, 1327-1341.e23 (2017)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC5680778/
    kind: paper
    accessed: 2026-12-19
  - key: pannuke-preprint
    title: "Gamper J. et al. PanNuke Dataset Extension, Insights and Baselines (arXiv 2003.10778 v1)"
    url: https://arxiv.org/abs/2003.10778v1
    kind: preprint
    accessed: 2026-12-19
---

Hepatocellular carcinoma (HCC) is the predominant primary malignancy of the liver and develops
frequently against a background of chronic liver disease and cirrhosis. **TCGA-LIHC** provides
diagnostic FFPE whole-slide images linked to clinical outcome and molecular profiles, serving as
a standard liver cohort in pan-cancer pretraining and survival studies.

At the cellular level, liver tissue is included among the 19 tissue types in **PanNuke**. Several
catalogued encoders (such as HIPT and Phikon-v2) include TCGA-LIHC slides in pretraining, which
the relation labels below surface explicitly.
