// Link check helpers: URL extraction from content files and status classification (no network).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, extractUrls } from '../scripts/lib/links-core.ts';

test('extracts each URL once, without trailing punctuation or delimiters', () => {
  const text = `url: https://arxiv.org/abs/2308.15474v1
note: see [the card](https://huggingface.co/MahmoodLab/UNI). Also "https://doi.org/10.1038/x".
again https://arxiv.org/abs/2308.15474v1, and <https://example.org/a?b=1>`;
  assert.deepEqual(extractUrls(text), [
    'https://arxiv.org/abs/2308.15474v1',
    'https://huggingface.co/MahmoodLab/UNI',
    'https://doi.org/10.1038/x',
    'https://example.org/a?b=1',
  ]);
});

test('only gone pages and unknown hosts count as broken', () => {
  assert.equal(classify({ status: 200 }), 'ok');
  assert.equal(classify({ status: 301 }), 'ok');
  assert.equal(classify({ status: 404 }), 'broken');
  assert.equal(classify({ status: 410 }), 'broken');
  assert.equal(classify({ error: 'ENOTFOUND: getaddrinfo ENOTFOUND gone.example' }), 'broken');
  assert.equal(classify({ status: 403 }), 'blocked');
  assert.equal(classify({ status: 429 }), 'blocked');
  assert.equal(classify({ status: 503 }), 'unreachable');
  assert.equal(classify({ error: 'TimeoutError: The operation was aborted due to timeout' }), 'unreachable');
});
