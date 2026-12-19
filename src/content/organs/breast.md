---
id: breast
title: Breast
tagline: Lymph-node metastasis, lesion and carcinoma subtyping, and receptor status from H&E.
featured: false
summary: >-
  Breast is covered through four task lines: detecting metastases in lymph nodes (CAMELYON16,
  CAMELYON17, PCam, Camelyon17-WILDS) or predicting nodal status from the primary biopsy (BCNB);
  subtyping lesions and carcinomas (BRACS, BACH, TCGA-BRCA); and predicting ER, PR and HER2 status
  from H&E (BCNB, TCGA-BRCA).
review_status: verified
last_verified: 2026-11-28
sources:
  - key: camelyon-gigascience
    title: "Litjens et al. 1399 H&E-stained sentinel lymph node sections of breast cancer patients: the CAMELYON dataset. GigaScience (2018)"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6007545/
    kind: paper
    accessed: 2026-11-20
  - key: bracs-preprint
    title: "Brancati et al. BRACS: A Dataset for BReAst Carcinoma Subtyping in H&E Histology Images (arXiv 2111.04740)"
    url: https://arxiv.org/abs/2111.04740
    kind: preprint
    accessed: 2026-11-20
---

Four distinct problems share this page. **Sentinel lymph node assessment** asks whether a
breast cancer has spread to the node, and how large the largest metastasis is. It is a search
problem: small tumour deposits hidden in a gigapixel slide. The CAMELYON challenges turned it into
the field's first widely used WSI benchmark.

**Lesion subtyping** works on the breast tissue itself. Benign, atypical and malignant lesions
sit on a spectrum, and the atypical categories are rare and hard to call. BRACS provides slide
and region-level labels across that spectrum, with patient-level splits.

**Carcinoma subtyping** asks a narrower question: is an invasive carcinoma ductal or lobular? It is
usually built from TCGA-BRCA, where lobular cases are the minority class.

**Receptor status** prediction tries to read the immunohistochemistry result (ER, PR, HER2) off the
H&E slide. A common protocol trains on TCGA-BRCA and tests on BCNB, a biopsy cohort from a different
country; BCNB also carries axillary node status, which lets a model predict nodal spread from the
primary tumour alone.

Many "breast" methods were evaluated on only one of these lines, and several encoders were pretrained
on TCGA-BRCA itself. The relation labels below tell you which is which.
