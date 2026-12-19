// Batch 2 regression test: nucleus instance segmentation task family, PanNuke & Lizard datasets,
// and HoVer-Net & CellViT methods are built, linked and carry verified evidence rows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const page = (p: string) => readFileSync(join(dist, p, 'index.html'), 'utf8');

test('nucleus segmentation family, PanNuke, Lizard, HoVer-Net and CellViT are built and linked', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  const family = page('tasks/nucleus-instance-segmentation');
  assert.ok(family.includes('Pan-cancer nucleus segmentation'), 'family links pan-cancer clinical task');
  assert.ok(family.includes('Colonic nucleus segmentation'), 'family links colonic clinical task');
  assert.ok(family.includes('data-method="cellvit"'), 'family aggregates CellViT evaluation');
  assert.ok(family.includes('data-method="hover-net"'), 'family aggregates HoVer-Net evaluation');

  const pannuke = page('datasets/pannuke');
  assert.ok(pannuke.includes('data-method="cellvit" data-uses="evaluation"'));
  assert.ok(pannuke.includes('data-method="hover-net" data-uses="evaluation"'));

  const lizard = page('datasets/lizard');
  assert.ok(lizard.includes('data-method="hover-net" data-uses="evaluation"'));

  const cellvit = page('methods/cellvit');
  assert.ok(cellvit.includes('Uses encoder') && cellvit.includes('HIPT'), 'CellViT shows HIPT encoder lineage');
  assert.ok(cellvit.includes('Instance segmentation mask'), 'CellViT displays instance-mask output');
});
