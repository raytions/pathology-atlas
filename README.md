# Pathology Atlas

**https://raytions.github.io/pathology-atlas/**

A source-checked map of computational pathology resources. Start from an organ, a clinical task
or a dataset, and see which datasets exist for it, which methods and foundation models were
evaluated on them, and the papers that say so.

![Graph view: CAMELYON16 selected, showing its task and the methods evaluated on it](docs/assets/graph.png)

## What makes it different

- **Every fact points to its source.** Scale, splits, access route, licence and each
  method–dataset link name the paper table, data portal or model card they come from.
- **Links say what kind of link they are.** "Evaluated on", "fine-tuned on", "pretrained on"
  and "same task family, no recorded result" are kept apart, so a model is never shown as
  evaluated on a dataset it only used for pretraining.
- **Unknown stays unknown.** Fields nobody has confirmed read *Not verified* instead of a guess.
  Entries go public only after review.
- **Access and licence are separate.** How to get a dataset or model weights, and what you may do
  with them, are listed side by side.

## What's covered

Early release: 9 organs (brain, breast, colorectum, kidney, liver, lung, prostate, skin, stomach), 27 tasks, 41 datasets and 35 methods,
including slide-level and patch-level foundation models (UNI, CONCH, Virchow, Prov-GigaPath,
TITAN, THREADS and others). More organs, benchmark datasets and models are being added; see
[docs/coverage.md](docs/coverage.md) for what is planned.

Browse by [organ](https://raytions.github.io/pathology-atlas/organs/),
[task](https://raytions.github.io/pathology-atlas/tasks/),
[dataset](https://raytions.github.io/pathology-atlas/datasets/),
[method](https://raytions.github.io/pathology-atlas/methods/), or explore the
[graph](https://raytions.github.io/pathology-atlas/graph/).

## Help improve it

- Something wrong or out of date? [Report a factual error](https://github.com/raytions/pathology-atlas/issues/new?template=fact-error.yml).
- A dataset or model that should be here? [Suggest a resource](https://github.com/raytions/pathology-atlas/issues/new?template=suggest-resource.yml).
- Editing entries or the site: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

- Content (`src/content/`, `docs/`, site text and illustrations): [CC BY 4.0](LICENSE-CONTENT).
- Code: [MIT](LICENSE).
- Datasets, model weights and papers described here keep their own licences, which each entry
  records.
