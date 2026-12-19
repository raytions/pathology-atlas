// Batch 4 regression test: Skin & Liver organs, survival-prediction task family, TCGA-SKCM,
// TCGA-LIHC, UniToPatho and Gleason2019 datasets are built, linked and carry verified relations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const page = (p: string) => readFileSync(join(dist, p, 'index.html'), 'utf8');

test('Skin, Liver, Survival task family, UniToPatho and Gleason2019 are built and linked', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  for (const p of [
    'organs/skin',
    'organs/liver',
    'diseases/cutaneous-melanoma',
    'diseases/hepatocellular-carcinoma',
    'tasks/survival-prediction',
    'tasks/melanoma-survival-prediction',
    'tasks/liver-cancer-survival-prediction',
    'datasets/tcga-skcm',
    'datasets/tcga-lihc',
    'datasets/unitopatho',
    'datasets/gleason2019',
  ]) {
    assert.ok(existsSync(join(dist, p, 'index.html')), `${p} is built`);
  }

  const survival = page('tasks/survival-prediction');
  assert.ok(survival.includes('Melanoma survival prediction'));
  assert.ok(survival.includes('Liver cancer survival prediction'));
  assert.ok(survival.includes('data-method="gpfm"'), 'survival family aggregates GPFM TCGA-SKCM evaluation');

  const unitopatho = page('datasets/unitopatho');
  assert.ok(unitopatho.includes('9,536') && unitopatho.includes('data-method="gpfm"') && unitopatho.includes('data-method="conch"'));

  const gleason = page('datasets/gleason2019');
  assert.ok(gleason.includes('TMA core') && gleason.includes('Pixel mask'));
});
