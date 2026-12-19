/**
 * Build deterministic BibTeX and plain-text citations strictly from verified source metadata.
 * Never invents authors, venues, pages or years not present in the source string or entry.
 */

export interface CitationSource {
  key: string;
  title: string;
  url: string;
  kind: string;
  accessed?: string;
}

export interface CitationInput {
  id: string;
  title: string;
  year?: number;
  venue?: string;
  primary?: CitationSource;
}

function escapeBib(s: string): string {
  return s.replace(/[{}]/g, '').replace(/&/g, '\\&').trim();
}

function extractYear(text: string, fallback?: number): string | undefined {
  const m = text.match(/\b(19\d{2}|20\d{2})\b/);
  return m ? m[1] : fallback ? String(fallback) : undefined;
}

function extractArxiv(text: string, url: string): string | undefined {
  const m = (url + ' ' + text).match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})|arXiv[:\s]+(\d{4}\.\d{4,5})/i);
  return m ? (m[1] ?? m[2]) : undefined;
}

function extractDoi(url: string): string | undefined {
  const m = url.match(/doi\.org\/(10\.[^\s?#]+)/i);
  return m ? m[1] : undefined;
}

function splitAuthorAndTitle(raw: string): { author?: string; title: string; tail?: string } {
  // Common format in atlas sources: "Author A. et al. Paper title. Venue (2024)"
  const etAl = raw.match(/^(.+?et al\.)\s+(.+)$/);
  if (etAl) {
    const rest = etAl[2];
    const dot = rest.indexOf('. ');
    if (dot > 12) {
      return { author: etAl[1].replace(/\.$/, ''), title: rest.slice(0, dot), tail: rest.slice(dot + 2) };
    }
    return { author: etAl[1].replace(/\.$/, ''), title: rest };
  }
  const firstDot = raw.indexOf('. ');
  if (firstDot > 4 && firstDot < 60) {
    const rest = raw.slice(firstDot + 2);
    const secondDot = rest.indexOf('. ');
    if (secondDot > 12) {
      return { author: raw.slice(0, firstDot), title: rest.slice(0, secondDot), tail: rest.slice(secondDot + 2) };
    }
    return { author: raw.slice(0, firstDot), title: rest };
  }
  return { title: raw };
}

export function buildBibtex(input: CitationInput): string {
  const src = input.primary;
  const rawTitle = src?.title ?? input.title;
  const parsed = splitAuthorAndTitle(rawTitle);
  const year = extractYear(rawTitle, input.year);
  const arxiv = src ? extractArxiv(rawTitle, src.url) : undefined;
  const doi = src ? extractDoi(src.url) : undefined;
  const key = `${input.id.replace(/[^a-z0-9]+/gi, '_')}${year ?? ''}`;
  const venue = input.venue ?? parsed.tail?.replace(/\s*\(?(?:19|20)\d{2}\)?\.?$/, '').trim();

  const isConf = Boolean(venue && /\b(CVPR|ICCV|ICCVW|ECCV|MICCAI|ICML|NeurIPS|ICIP|BIBM|ECDP)\b/i.test(venue));
  const isJournal = Boolean(!isConf && venue && !/arXiv|preprint|medRxiv|bioRxiv/i.test(venue) && src?.kind === 'paper');
  const entryType = isConf ? 'inproceedings' : isJournal ? 'article' : 'misc';

  const lines: string[] = [`@${entryType}{${key},`];
  if (parsed.author) lines.push(`  author = {${escapeBib(parsed.author)}},`);
  lines.push(`  title = {{${escapeBib(parsed.title)}}},`);
  if (isConf && venue) lines.push(`  booktitle = {${escapeBib(venue)}},`);
  else if (isJournal && venue) lines.push(`  journal = {${escapeBib(venue)}},`);
  if (year) lines.push(`  year = {${year}},`);
  if (arxiv) {
    lines.push(`  eprint = {${arxiv}},`);
    lines.push(`  archivePrefix = {arXiv},`);
  }
  if (doi) lines.push(`  doi = {${doi}},`);
  if (src?.url) lines.push(`  url = {${src.url}},`);
  lines.push('}');
  return lines.join('\n');
}

export function buildPlainCitation(input: CitationInput): string {
  if (input.primary) return `${input.primary.title}. ${input.primary.url}`;
  return `${input.title}${input.year ? ` (${input.year})` : ''}.`;
}
