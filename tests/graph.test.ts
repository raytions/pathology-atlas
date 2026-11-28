// /graph/ data: no dangling edges, one edge per method–dataset pair with every use kept.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildGraph, type GraphInput } from '../src/lib/graph.ts';

const e = <D>(id: string, data: D) => ({ id, data: { title: id, summary: '', ...data } });
const href = { organ: String, disease: String, task: String, dataset: String, method: String };

const input: GraphInput = {
  organs: [e('breast', {})],
  diseases: [e('nodal', { organs: ['breast'] })],
  tasks: [
    e('slide-cls', { scope: 'general', organs: [], diseases: [], broader: [] }),
    e('detect', { scope: 'specific', organs: ['breast'], diseases: ['nodal'], broader: ['slide-cls'] }),
    e('orphan', { scope: 'specific', organs: ['breast'], diseases: ['pending-disease'], broader: [] }),
  ],
  datasets: [e('camelyon', { tasks: ['detect', 'pending-task'] })],
  methods: [
    e('uni', {
      short_name: 'UNI',
      tasks: ['slide-cls'],
      datasets: [
        { dataset: 'camelyon', use: 'evaluation' as const },
        { dataset: 'camelyon', use: 'fine-tuning' as const },
        { dataset: 'pending-ds', use: 'pretraining' as const },
      ],
    }),
    e('virchow', {
      tasks: ['slide-cls'],
      datasets: [{ dataset: 'camelyon', use: 'evaluation' as const, note: 'Third-party result, reported by X.' }],
    }),
  ],
  href,
};

test('graph drops edges to non-public entries and merges relation uses', () => {
  const { nodes, edges } = buildGraph(input);
  const ids = new Set(nodes.map((n) => n.id));
  for (const x of edges) assert.ok(ids.has(x.source) && ids.has(x.target), x.id);

  const rel = edges.filter((x) => x.kind === 'relation');
  assert.deepEqual(rel.map((x) => [x.source, x.target, x.uses, x.thirdParty]), [
    ['uni', 'camelyon', ['evaluation', 'fine-tuning'], false],
    ['virchow', 'camelyon', ['evaluation'], true],
  ]);

  assert.equal(nodes.find((n) => n.id === 'slide-cls')?.kind, 'family');
  assert.equal(nodes.find((n) => n.id === 'uni')?.label, 'UNI');
  // A task whose only disease is not public falls back to its organ.
  assert.ok(edges.some((x) => x.source === 'orphan' && x.target === 'breast'));
  assert.ok(!edges.some((x) => x.source === 'detect' && x.target === 'breast'));
});
