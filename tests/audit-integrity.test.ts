// Audit regression checks:
//  1. Validator catches reviewer_notes leaks in public fields, duplicate relation anchors, and missing third-party prefixes.
//  2. Built HTML pages never glue words straight onto inline links/strong tags without separating whitespace,
//     and task-family pages display recorded clinical-task evaluations instead of claiming none exist.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateContent } from '../src/lib/validate.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

function withTempContent(mutate: (contentDir: string) => void): string[] {
  const dir = mkdtempSync(join(tmpdir(), 'atlas-audit-'));
  try {
    mkdirSync(join(dir, 'src'), { recursive: true });
    cpSync(join(root, 'src', 'content'), join(dir, 'src', 'content'), { recursive: true });
    mutate(join(dir, 'src', 'content'));
    return validateContent(dir).errors;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('validator rejects reviewer_notes leaks, duplicate relation anchors and unprefixed third-party notes', () => {
  const leakErrors = withTempContent((contentDir) => {
    const p = join(contentDir, 'methods', 'abmil.yaml');
    writeFileSync(p, readFileSync(p, 'utf8').replace('Reference code targets PyTorch 0.3.1', 'See reviewer_notes for PyTorch 0.3.1'));
  });
  assert.ok(leakErrors.some((e) => e.includes('references internal reviewer_notes')), leakErrors.join('\n'));

  const dupErrors = withTempContent((contentDir) => {
    writeFileSync(
      join(contentDir, 'methods', 'dup-fixture.yaml'),
      [
        'id: dup-fixture',
        'title: Dup fixture',
        'summary: Fixture method used only by tests to verify duplicate relation anchor detection.',
        'category: mil-aggregator',
        'tasks: [wsi-classification]',
        'input_granularity: [patch-features]',
        'output_granularity: [slide-label]',
        'primary_paper: s',
        'review_status: draft',
        'datasets:',
        '  - dataset: panda',
        '    use: evaluation',
        '    task: gleason-grading',
        '    evidence: s',
        '  - dataset: panda',
        '    use: evaluation',
        '    task: gleason-grading',
        '    evidence: s',
        'sources:',
        '  - key: s',
        '    title: Fixture paper',
        '    url: https://example.org/',
        '    kind: paper',
      ].join('\n'),
    );
  });
  assert.ok(dupErrors.some((e) => e.includes('duplicate dataset relation anchor')), dupErrors.join('\n'));

  const tpErrors = withTempContent((contentDir) => {
    writeFileSync(
      join(contentDir, 'methods', 'tp-fixture.yaml'),
      [
        'id: tp-fixture',
        'title: Third-party fixture',
        'summary: Fixture method used only by tests to verify third-party relation note prefixes.',
        'category: mil-aggregator',
        'tasks: [wsi-classification]',
        'input_granularity: [patch-features]',
        'output_granularity: [slide-label]',
        'primary_paper: s',
        'review_status: draft',
        'datasets:',
        '  - dataset: panda',
        '    use: evaluation',
        '    task: gleason-grading',
        '    evidence: s',
        '    note: Reported by external authors, not by this model team.',
        'sources:',
        '  - key: s',
        '    title: Fixture paper',
        '    url: https://example.org/',
        '    kind: paper',
      ].join('\n'),
    );
  });
  assert.ok(tpErrors.some((e) => e.includes('must start with "Third-party result"')), tpErrors.join('\n'));
});

test('built pages have no missing spaces around inline links/strong tags and populate task-family relations', { skip: !existsSync(dist) && 'dist/ not built' }, () => {
  for (const f of readdirSync(dist, { recursive: true }) as string[]) {
    if (!f.endsWith('.html')) continue;
    const html = readFileSync(join(dist, f), 'utf8');
    assert.ok(!/[A-Za-z0-9?]<(a|strong|em|code)\b(?![^>]*align-super)(?![^>]*sr-only)/.test(html), `${f} glues text before an inline element`);
    assert.ok(!/<\/(a|strong|em|code)>[A-Za-z0-9]/.test(html), `${f} glues text after an inline element`);
  }
  const wsiFamily = readFileSync(join(dist, 'tasks', 'wsi-classification', 'index.html'), 'utf8');
  assert.ok(!wsiFamily.includes('data-empty-direct'), 'wsi-classification family page shows recorded clinical-task relations');
  assert.ok(wsiFamily.includes('data-method="clam"'), 'CLAM appears under recorded relations on wsi-classification');
});
