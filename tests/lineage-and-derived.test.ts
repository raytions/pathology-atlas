// Tests for Batch 1 schema extensions: derived_from datasets, related_methods lineage,
// new output/annotation vocabularies, and separation of Camelyon17-WILDS from CAMELYON17.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGraph, type GraphInput } from '../src/lib/graph.ts';
import { ANNOTATION_GRANULARITY, METHOD_RELATION, OUTPUT_GRANULARITY } from '../src/lib/vocab.ts';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const page = (p: string) => readFileSync(join(dist, p, 'index.html'), 'utf8');

test('vocabulary includes segmentation, vision-language and method-lineage values', () => {
  assert.ok('instance-mask' in ANNOTATION_GRANULARITY);
  for (const k of ['pixel-mask', 'instance-mask', 'text-embedding', 'zero-shot-label', 'report-text']) {
    assert.ok(k in OUTPUT_GRANULARITY, `OUTPUT_GRANULARITY missing ${k}`);
  }
  for (const k of ['supersedes', 'distilled-from', 'uses-encoder', 'variant-of', 'related-to']) {
    assert.ok(k in METHOD_RELATION, `METHOD_RELATION missing ${k}`);
  }
});

test('graph builds derived-from and lineage edges and drops non-public targets', () => {
  const e = <D>(id: string, data: D) => ({ id, data: { title: id, summary: '', ...data } });
  const input: GraphInput = {
    organs: [e('breast', {})],
    diseases: [],
    tasks: [e('detect', { scope: 'specific', organs: ['breast'], diseases: [], broader: [] })],
    datasets: [
      e('camelyon17', { tasks: ['detect'] }),
      e('camelyon17-wilds', { tasks: ['detect'], derived_from: { dataset: 'camelyon17' } }),
    ],
    methods: [
      e('h0', { tasks: ['detect'], datasets: [] }),
      e('h0-mini', {
        tasks: ['detect'],
        datasets: [],
        related_methods: [
          { method: 'h0', relation: 'distilled-from' },
          { method: 'draft-teacher', relation: 'supersedes' },
        ],
      }),
    ],
    href: { organ: String, disease: String, task: String, dataset: String, method: String },
  };
  const { edges } = buildGraph(input);
  assert.ok(edges.some((x) => x.kind === 'derived-from' && x.source === 'camelyon17-wilds' && x.target === 'camelyon17'));
  assert.ok(edges.some((x) => x.kind === 'lineage' && x.source === 'h0-mini' && x.target === 'h0' && x.relation === 'distilled-from'));
  assert.ok(!edges.some((x) => x.target === 'draft-teacher'));
});

test('built pages separate Camelyon17-WILDS from CAMELYON17 and render bidirectional lineage', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  const wilds = page('datasets/camelyon17-wilds');
  assert.ok(wilds.includes('Derived from'), 'Camelyon17-WILDS shows Derived from field');
  assert.ok(wilds.includes('CAMELYON17'), 'Camelyon17-WILDS links to CAMELYON17');
  for (const m of ['uni', 'uni2-h', 'virchow', 'virchow2', 'h-optimus-0', 'h-optimus-1']) {
    assert.ok(wilds.includes(`data-method="${m}"`), `${m} appears on Camelyon17-WILDS`);
  }

  const c17 = page('datasets/camelyon17');
  assert.ok(c17.includes('Derived datasets'), 'CAMELYON17 shows Derived datasets field');
  assert.ok(c17.includes('Camelyon17-WILDS'), 'CAMELYON17 links back to Camelyon17-WILDS');
  assert.ok(!c17.includes('data-method="virchow2" data-uses="evaluation"'), 'Virchow2 WILDS tile eval no longer sits on CAMELYON17');

  const h0 = page('methods/h-optimus-0');
  assert.ok(h0.includes('Model lineage'), 'H-optimus-0 shows incoming Model lineage');
  assert.ok(h0.includes('Distilled into') && h0.includes('H0-mini'), 'H-optimus-0 shows Distilled into H0-mini');
  assert.ok(h0.includes('Superseded by') && h0.includes('H-optimus-1'), 'H-optimus-0 shows Superseded by H-optimus-1');
});
