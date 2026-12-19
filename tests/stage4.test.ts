// Stage 4 + maduc7 dataset expansion tests: BibTeX generator, /catalog.json static export,
// /search/, /compare/, CiteBox on detail pages, and the 6 newly verified datasets.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBibtex, buildPlainCitation } from '../src/lib/citation.ts';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const page = (p: string) => readFileSync(join(dist, p, 'index.html'), 'utf8');

test('citation helpers emit clean BibTeX and plain citation without inventing fields', () => {
  const bib = buildBibtex({
    id: 'roam',
    title: 'ROAM',
    year: 2026,
    venue: 'IEEE BIBM 2026',
    primary: {
      key: 'roam-preprint',
      title: 'Tian X., Lu J., Tsalik E. et al. Region-Graph Optimal Transport Routing for Mixture-of-Experts Whole-Slide Image Classification. IEEE BIBM 2026 (arXiv 2612.18876 v1)',
      url: 'https://arxiv.org/abs/2612.18876v1',
      kind: 'preprint',
    },
  });
  assert.ok(bib.startsWith('@inproceedings{roam2026,'));
  assert.ok(bib.includes('author = {Tian X., Lu J., Tsalik E. et al},'));
  assert.ok(bib.includes('booktitle = {IEEE BIBM 2026},'));
  assert.ok(bib.includes('eprint = {2612.18876},'));
  assert.ok(bib.includes('archivePrefix = {arXiv},'));

  const plain = buildPlainCitation({
    id: 'puma',
    title: 'PUMA',
    primary: {
      key: 'puma-paper',
      title: 'Schuiveling M. et al. PUMA. GigaScience 14, giaf011 (2025)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11837757/',
      kind: 'paper',
    },
  });
  assert.ok(plain.includes('Schuiveling M. et al.') && plain.includes('PMC11837757'));
});

test('catalog.json, search, compare, CiteBox and maduc7 datasets are built cleanly', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  const catalogPath = join(dist, 'catalog.json');
  assert.ok(existsSync(catalogPath), 'dist/catalog.json exists');
  const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
  assert.equal(catalog.schema_version, 1);
  assert.equal(catalog.counts.organs, 9);
  assert.equal(catalog.counts.datasets, 41);
  assert.equal(catalog.counts.methods, 35);
  assert.equal(catalog.datasets.length, 41);
  assert.equal(catalog.methods.length, 35);

  for (const ds of ['monuseg', 'consep', 'breakhis', 'chaoyang', 'paip2019', 'puma']) {
    const html = page(`datasets/${ds}`);
    assert.ok(html.includes('Cite primary source'), `${ds} renders CiteBox`);
    assert.ok(html.includes('Copy BibTeX'), `${ds} has Copy BibTeX button`);
  }

  const searchHtml = page('search');
  assert.ok(searchHtml.includes('id="atlas-search-input"') && searchHtml.includes('catalog.json'));

  const compareHtml = page('compare');
  assert.ok(compareHtml.includes('id="compare-data"') && compareHtml.includes('uni2-h') && compareHtml.includes('virchow2'));

  const uniHtml = page('methods/uni');
  assert.ok(uniHtml.includes('Cite primary source') && uniHtml.includes('Compare side by side'));
});
