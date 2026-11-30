// Every link to a relation row on a method page (/methods/<id>/#rel-...) must land on an element with that
// id, including rows that merge several datasets. Needs `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const pages = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? pages(p) : f === 'index.html' ? [p] : [];
  });

test('relation deep links resolve to an anchor on the method page', { skip: !existsSync(join(dist, 'methods')) && 'dist/ not built' }, () => {
  const ids = new Map<string, Set<string>>();
  const idsOf = (method: string) => {
    if (!ids.has(method)) {
      const html = readFileSync(join(dist, 'methods', method, 'index.html'), 'utf8');
      ids.set(method, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    }
    return ids.get(method)!;
  };
  let checked = 0;
  for (const file of pages(dist)) {
    for (const [, method, anchor] of readFileSync(file, 'utf8').matchAll(/href="(?:\/[^"/]+)?\/methods\/([^/"]+)\/#(rel-[^"]+)"/g)) {
      assert.ok(idsOf(method).has(anchor), `${file.slice(dist.length)} links to /methods/${method}/#${anchor}, which does not exist`);
      checked++;
    }
  }
  assert.ok(checked > 50, `expected many relation links, found ${checked}`);
});
