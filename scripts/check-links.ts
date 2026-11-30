/**
 * Checks every external URL cited in src/content. Prints a Markdown report (also to the GitHub job
 * summary) and exits 1 only when a link is broken (404 / 410 / unknown host). Blocked and
 * temporarily unreachable links are listed for a human to look at but do not fail the run.
 *
 * Run: node scripts/check-links.ts   (Node 22.18+; makes network requests)
 */
import { readdirSync, readFileSync, appendFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { classify, extractUrls, type LinkStatus } from './lib/links-core.ts';

const ROOT = join(import.meta.dirname, '..');
const CONTENT = join(ROOT, 'src', 'content');
const TIMEOUT_MS = 20_000;
const CONCURRENCY = 6;
// A plain client name; no personal or project-owner details are sent.
const HEADERS = { 'user-agent': 'Mozilla/5.0 (compatible; link-check)', accept: 'text/html,application/pdf,*/*' };

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(ya?ml|md)$/.test(f) ? [p] : [];
  });
}

const where = new Map<string, Set<string>>();
for (const f of files(CONTENT)) {
  for (const u of extractUrls(readFileSync(f, 'utf8'))) {
    if (!where.has(u)) where.set(u, new Set());
    where.get(u)!.add(relative(ROOT, f));
  }
}

async function probe(url: string): Promise<{ status?: number; error?: string }> {
  // HEAD is a fast path only: some servers answer HEAD with 403 / 404 / 405, so any failure is
  // confirmed with a GET (body discarded) before judging.
  for (const method of ['HEAD', 'GET'] as const) {
    try {
      const res = await fetch(url, { method, headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
      await res.body?.cancel();
      if (method === 'HEAD' && res.status >= 400) continue;
      return { status: res.status };
    } catch (e) {
      const err = e as Error & { cause?: { code?: string } };
      if (method === 'GET') return { error: `${err.cause?.code ?? err.name}: ${err.message}` };
    }
  }
  return {};
}

const urls = [...where.keys()].sort();
const results = new Map<string, { status: LinkStatus; detail: string }>();
let next = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      const r = await probe(url);
      results.set(url, { status: classify(r), detail: r.status ? `HTTP ${r.status}` : (r.error ?? 'no response') });
    }
  }),
);

const groups: [LinkStatus, string][] = [
  ['broken', 'Broken (fix or replace)'],
  ['unreachable', 'Unreachable this run (often temporary)'],
  ['blocked', 'Refused automated access (check in a browser)'],
];
const lines = [`# Link check`, '', `${urls.length} distinct URLs in src/content.`, ''];
for (const [status, title] of groups) {
  const rows = urls.filter((u) => results.get(u)!.status === status);
  lines.push(`## ${title}: ${rows.length}`, '');
  for (const u of rows) lines.push(`- ${u} (${results.get(u)!.detail}) in ${[...where.get(u)!].join(', ')}`);
  lines.push('');
}
const report = lines.join('\n');
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
process.exit(urls.some((u) => results.get(u)!.status === 'broken') ? 1 : 0);
