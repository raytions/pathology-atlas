/**
 * Pure helpers for the link check (scripts/check-links.ts), kept separate so tests run without network.
 */

/** Every http(s) URL in a text, without trailing punctuation or Markdown / YAML delimiters. */
export function extractUrls(text: string): string[] {
  const found = text.match(/https?:\/\/[^\s"'<>`)\]]+/g) ?? [];
  return [...new Set(found.map((u) => u.replace(/[.,;:!?]+$/, '')))];
}

export type LinkStatus = 'ok' | 'blocked' | 'broken' | 'unreachable';

/**
 * - broken: the server says the page is gone (404 / 410) or the host does not exist. Fails the check.
 * - blocked: the server refuses automated clients (401 / 403 / 429 / 999, as publishers and portals
 *   often do). Reported, not failed: a browser usually still opens the page.
 * - unreachable: timeouts, resets and 5xx errors, which are usually temporary. Reported, not failed.
 */
export function classify(result: { status?: number; error?: string }): LinkStatus {
  const { status, error } = result;
  if (error) return /ENOTFOUND|EAI_AGAIN.*NXDOMAIN|getaddrinfo ENOTFOUND/.test(error) ? 'broken' : 'unreachable';
  if (status === undefined) return 'unreachable';
  if (status < 400) return 'ok';
  if (status === 404 || status === 410) return 'broken';
  if (status === 401 || status === 403 || status === 429 || status === 999) return 'blocked';
  return 'unreachable';
}
