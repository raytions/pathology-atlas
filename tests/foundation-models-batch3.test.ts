// Batch 3 regression test: high-impact patch and slide foundation models (CHIEF, PRISM, MADELEINE,
// COBRA, Hibou-B/L, Kaiko, GPFM, Lunit-DINO, CONCH v1.5) are public with lineage and relations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const page = (p: string) => readFileSync(join(dist, p, 'index.html'), 'utf8');

test('Batch 3 foundation models are built with verified encoder lineage', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  for (const id of ['chief', 'prism', 'madeleine', 'cobra', 'hibou-b', 'hibou-l', 'kaiko', 'gpfm', 'lunit-dino', 'conch-v1-5']) {
    assert.ok(existsSync(join(dist, 'methods', id, 'index.html')), `${id} page is built`);
  }
  const conch15 = page('methods/conch-v1-5');
  assert.ok(conch15.includes('Supersedes') && conch15.includes('CONCH'));
  assert.ok(conch15.includes('Used as encoder by') && conch15.includes('TITAN') && conch15.includes('THREADS'));

  const prism = page('methods/prism');
  assert.ok(prism.includes('Uses encoder') && prism.includes('Virchow'));
  assert.ok(prism.includes('Generated pathology text / report'));

  const gpfm = page('methods/gpfm');
  assert.ok(gpfm.includes('Distilled from') && gpfm.includes('UNI') && gpfm.includes('CONCH') && gpfm.includes('Phikon'));
});
