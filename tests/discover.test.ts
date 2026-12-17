// Discovery pipeline helpers: family detection, catalogue matching, inbox merging.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  classify,
  decodeXml,
  familyKey,
  mergeInbox,
  relationToCatalogue,
  renderCandidates,
  suggestAction,
  toCandidate,
  type CatalogueEntry,
  sameUrl,
  type RawHit,
} from '../scripts/lib/discover-core.ts';
import { loadCatalogue, resolveInboxOutDir } from '../scripts/discover-models.ts';

const catalogue: CatalogueEntry[] = [
  { id: 'uni', title: 'UNI', shortName: 'UNI', urls: ['https://huggingface.co/MahmoodLab/UNI'], status: 'verified' },
  { id: 'virchow', title: 'Virchow', shortName: 'Virchow', urls: ['https://huggingface.co/paige-ai/Virchow'], status: 'verified' },
  { id: 'phikon-v2', title: 'Phikon-v2', urls: ['https://huggingface.co/owkin/phikon-v2'], status: 'verified' },
];
const hf = (name: string, extra: Partial<RawHit> = {}): RawHit => ({ source: 'Hugging Face', via: 't', name, url: `https://huggingface.co/${name}`, text: name, ...extra });

test('family keys group versions and size variants without truncating plain names', () => {
  assert.equal(familyKey('MahmoodLab/UNI2-h'), 'uni');
  assert.equal(familyKey('UNI 2 (UNI2-h)'), 'uni');
  assert.equal(familyKey('UNI'), 'uni');
  assert.equal(familyKey('paige-ai/Virchow2'), 'virchow');
  assert.equal(familyKey('owkin/phikon'), familyKey('Phikon-v2'));
  assert.equal(familyKey('bioptimus/H-optimus-1'), familyKey('H-optimus-0'));
  assert.equal(familyKey('CONCH'), 'conch');
  assert.equal(familyKey('ABMIL'), 'abmil');
  assert.equal(familyKey('TransMIL'), 'transmil');
  assert.equal(familyKey('CTransPath'), 'ctranspath');
  assert.equal(familyKey('Prov-GigaPath'), 'provgigapath');
  assert.notEqual(familyKey('CONCH'), familyKey('UNI'));
});

test('catalogue matching: same resource, family member, unrelated', () => {
  assert.equal(relationToCatalogue(hf('MahmoodLab/UNI'), catalogue).kind, 'same');
  // A new version must not be hidden as an already-catalogued resource.
  assert.notEqual(relationToCatalogue(hf('owkin/phikon-v3'), catalogue).kind, 'same');
  assert.ok(sameUrl('https://arxiv.org/abs/2501.16652v1', 'https://arxiv.org/abs/2501.16652'));
  assert.ok(!sameUrl('https://github.com/bioptimus/releases/tree/main/models/h-optimus/v0', 'https://github.com/bioptimus/releases/tree/main/models/h-optimus/v1'));
  const fam = relationToCatalogue(hf('MahmoodLab/UNI2-h'), catalogue);
  assert.equal(fam.kind, 'family');
  assert.equal(fam.match?.id, 'uni');
  assert.equal(relationToCatalogue(hf('bioptimus/H-optimus-0'), catalogue).kind, 'none');
});

test('suggested actions never claim verification', () => {
  assert.equal(suggestAction(hf('x/y'), 'same'), 'extend');
  assert.equal(suggestAction(hf('x/y'), 'family'), 'verify');
  assert.equal(suggestAction(hf('x/y'), 'none'), 'new');
  const paperOnly: RawHit = { source: 'arXiv', via: 'q', name: 'Some model', url: 'https://arxiv.org/abs/1', text: 'foundation model' };
  assert.equal(suggestAction(paperOnly, 'none'), 'defer');
  const withCode = { ...paperOnly, links: ['https://github.com/a/b'] };
  assert.equal(suggestAction(withCode, 'none'), 'new');
});

test('candidate rows carry every inbox field and flag the variant relation', () => {
  const c = toCandidate([hf('MahmoodLab/UNI2-h', { text: 'self-supervised foundation model pathology' })], catalogue, '2026-11-20');
  assert.equal(c.type, 'foundation model');
  assert.match(c.relation, /variant of catalogued `uni`/);
  assert.equal(c.action, 'verify');
  const md = renderCandidates([c]);
  for (const field of ['Discovered', 'Type', 'Organ / task scope', 'Discovery source', 'Primary links', 'Duplicate / version relation', 'Suggested action', 'Missing evidence', 'Fit for next batch']) {
    assert.ok(md.includes(`| ${field}`), field);
  }
});

test('vision-language and task-specific classification', () => {
  assert.equal(classify('contrastive image-text pretraining with captions'), 'vision-language model');
  assert.equal(classify('a multiple instance learning model for grading'), 'task-specific model');
  assert.equal(classify('a viewer application'), 'other');
});

test('regenerating an inbox keeps reviewer notes outside and per-candidate Status lines inside', () => {
  const first = mergeInbox(null, '### 1. ModelA\n\n| Field | Value |\n| --- | --- |\n| Discovered | 2026-12-15 |\n\n### 2. ModelB\n\n| Field | Value |\n| --- | --- |\n| Discovered | 2026-12-15 |', '# Inbox');
  const edited =
    first
      .replace('# Inbox', '# Inbox\n\nReviewer: picked #2 for the next batch.')
      .replace('### 2. ModelB', 'Status: deferred (paper only)\n\n### 2. ModelB') + '\n## Triage\nkeep\n';
  const second = mergeInbox(edited, '### 1. ModelB\n\n| Field | Value |\n| --- | --- |\n| Discovered | 2026-12-15 |\n\n### 2. ModelA\n\n| Field | Value |\n| --- | --- |\n| Discovered | 2026-12-15 |', '# Inbox');
  assert.ok(second.includes('Reviewer: picked #2'));
  assert.ok(second.includes('## Triage\nkeep'));
  assert.ok(second.includes('Status: deferred (paper only)'), 'per-candidate Status line is preserved even when candidate order shifts');
});

test('decodeXml unescapes Atom entities from arXiv titles and abstracts', () => {
  assert.equal(decodeXml('Standardizing H&amp;E Biomarkers &lt;20x&gt; &quot;HETA&quot;'), 'Standardizing H&E Biomarkers <20x> "HETA"');
});

test('real catalogue matching resolves H0-mini, Virchow2, Phikon-v2 and UNI2-h to their own entries', () => {
  const realCat = loadCatalogue();
  for (const [hfId, expectedId] of [
    ['bioptimus/H0-mini', 'h0-mini'],
    ['paige-ai/Virchow2', 'virchow2'],
    ['owkin/phikon-v2', 'phikon-v2'],
    ['MahmoodLab/UNI2-h', 'uni2-h'],
    ['MahmoodLab/UNI', 'uni'],
  ] as const) {
    const r = relationToCatalogue(hf(hfId, { links: ['https://github.com/mahmoodlab/UNI'] }), realCat);
    if (hfId === 'MahmoodLab/UNI2-h') {
      assert.equal(r.kind, 'same');
      assert.equal(r.match?.id, 'uni2-h');
    } else {
      const clean = relationToCatalogue(hf(hfId), realCat);
      assert.equal(clean.kind, 'same');
      assert.equal(clean.match?.id, expectedId, `${hfId} should match ${expectedId}, got ${clean.match?.id}`);
    }
  }
  // An unrelated paper that merely links CLAM as a toolkit is flagged for review, never silently hidden as 'same'.
  const toolkitUser: RawHit = {
    source: 'arXiv',
    via: 'q',
    name: 'BrandNewMIL',
    url: 'https://arxiv.org/abs/2699.99999',
    text: 'new MIL model using CLAM preprocessing',
    links: ['https://github.com/mahmoodlab/CLAM'],
  };
  assert.equal(relationToCatalogue(toolkitUser, realCat).kind, 'family');
});

test('discovery script rejects --out inside src/ and accepts docs/inbox paths', () => {
  const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
  assert.equal(resolveInboxOutDir('docs/inbox', repoRoot), join(repoRoot, 'docs', 'inbox'));
  assert.ok(resolveInboxOutDir('../inbox/docs/inbox', repoRoot).endsWith(join('inbox', 'docs', 'inbox')));
  assert.throws(() => resolveInboxOutDir('src/content/methods', repoRoot), /Refusing to write discovery output inside src/);
  assert.throws(() => resolveInboxOutDir('docs/other', repoRoot), /must be a docs\/inbox path/);
});
