/**
 * Node/edge view of the public catalogue for the /graph/ page.
 * Pure (no Astro imports) so tests/graph.test.ts can run it under node --test.
 * Edges to entries that are not in the input (pending, or unknown) are dropped.
 */
import type { Use } from './relations.ts';
import type { MethodRelation } from './vocab.ts';

export type NodeKind = 'organ' | 'disease' | 'task' | 'family' | 'dataset' | 'method';
/** Structural links, derived dataset / method lineage links, plus one edge per method–dataset pair carrying every recorded use. */
export type EdgeKind = 'part-of' | 'broader' | 'covers' | 'built-for' | 'relation' | 'derived-from' | 'lineage';

export interface GraphNode {
  id: string;
  kind: NodeKind;
  label: string;
  title: string;
  summary: string;
  href: string;
}
export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  kind: EdgeKind;
  uses?: Use[];
  /** Lineage edges only: relation type between two methods. */
  relation?: MethodRelation;
  /** Relation edges only: every recorded relation for this pair is a third-party result. */
  thirdParty?: boolean;
}

type Entry<D> = { id: string; data: D & { title: string; summary: string } };
export interface GraphInput {
  organs: Entry<object>[];
  diseases: Entry<{ organs: string[] }>[];
  tasks: Entry<{ scope: string; organs: string[]; diseases: string[]; broader: string[] }>[];
  datasets: Entry<{ tasks: string[]; derived_from?: { dataset: string } }>[];
  methods: Entry<{
    short_name?: string;
    tasks: string[];
    datasets: { dataset: string; use: Use; note?: string }[];
    related_methods?: { method: string; relation: MethodRelation }[];
  }>[];
  href: Record<'organ' | 'disease' | 'task' | 'dataset' | 'method', (id: string) => string>;
}

export function buildGraph(c: GraphInput) {
  const nodes: GraphNode[] = [];
  const node = (e: Entry<object>, kind: NodeKind, href: string, label = e.data.title) =>
    nodes.push({ id: e.id, kind, label, title: e.data.title, summary: e.data.summary, href });

  c.organs.forEach((e) => node(e, 'organ', c.href.organ(e.id)));
  c.diseases.forEach((e) => node(e, 'disease', c.href.disease(e.id)));
  c.tasks.forEach((e) => node(e, e.data.scope === 'general' ? 'family' : 'task', c.href.task(e.id)));
  c.datasets.forEach((e) => node(e, 'dataset', c.href.dataset(e.id)));
  c.methods.forEach((e) => node(e, 'method', c.href.method(e.id), e.data.short_name ?? e.data.title));

  const known = new Set(nodes.map((n) => n.id));
  const edges = new Map<string, GraphEdge>();
  const edge = (source: string, target: string, kind: EdgeKind, use?: Use, thirdParty?: boolean, relation?: MethodRelation) => {
    if (!known.has(source) || !known.has(target)) return;
    const id = `${kind}:${source}:${target}`;
    const e = edges.get(id) ?? { id, source, target, kind };
    if (use && !e.uses?.includes(use)) e.uses = [...(e.uses ?? []), use];
    if (thirdParty !== undefined) e.thirdParty = (e.thirdParty ?? true) && thirdParty;
    if (relation) e.relation = relation;
    edges.set(id, e);
  };

  const diseaseById = new Map(c.diseases.map((d) => [d.id, d]));
  for (const d of c.diseases) d.data.organs.forEach((o) => edge(d.id, o, 'part-of'));
  for (const t of c.tasks) {
    // A clinical task hangs off its diseases; for any organ not covered by a public disease, link straight to the organ.
    const diseases = t.data.diseases.filter((x) => known.has(x));
    diseases.forEach((x) => edge(t.id, x, 'part-of'));
    const coveredOrgans = new Set(diseases.flatMap((x) => diseaseById.get(x)?.data.organs ?? []));
    t.data.organs.filter((o) => !coveredOrgans.has(o)).forEach((o) => edge(t.id, o, 'part-of'));
    t.data.broader.forEach((b) => edge(t.id, b, 'broader'));
  }
  for (const d of c.datasets) {
    d.data.tasks.forEach((t) => edge(d.id, t, 'covers'));
    if (d.data.derived_from) edge(d.id, d.data.derived_from.dataset, 'derived-from');
  }
  for (const m of c.methods) {
    m.data.tasks.forEach((t) => edge(m.id, t, 'built-for'));
    m.data.datasets.forEach((r) => edge(m.id, r.dataset, 'relation', r.use, /^Third-party result/.test(r.note ?? '')));
    (m.data.related_methods ?? []).forEach((r) => edge(m.id, r.method, 'lineage', undefined, undefined, r.relation));
  }
  return { nodes, edges: [...edges.values()] };
}
