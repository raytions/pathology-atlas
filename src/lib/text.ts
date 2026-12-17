// Pure display helpers for long strings (no Astro imports, so they are unit tested).

/**
 * The long name to show under a method's short name, without repeating the abbreviation:
 * "HIPT (Hierarchical Image Pyramid Transformer)" -> "Hierarchical Image Pyramid Transformer",
 * "Attention-based deep MIL (ABMIL)" -> "Attention-based deep MIL". Undefined when nothing is left.
 */
export function longName(d: { title: string; short_name?: string }): string | undefined {
  const s = d.short_name;
  if (!s || s === d.title) return undefined;
  const esc = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rest = d.title
    .replace(new RegExp(`^${esc}\\s*\\((.*)\\)$`), '$1')
    .replace(new RegExp(`\\s*\\(${esc}\\)$`), '')
    .trim();
  return rest && rest !== s ? rest : undefined;
}

// A sentence ends at ". " before a capital or "(", but not after common abbreviations.
const SENTENCE_END = /(?<!\b(?:al|e\.g|i\.e|vs|cf|Fig|Figs|No|approx|Ext|Suppl))\.\s+(?=[A-Z(])/;

/**
 * Splits a note into its first sentence and the rest, so a table can show the lead and fold the
 * detail. `rest` is empty when the note is one sentence or the remainder is too short to fold.
 */
export function splitLead(note: string, minRest = 40): { lead: string; rest: string } {
  const m = SENTENCE_END.exec(note);
  if (!m) return { lead: note, rest: '' };
  const cut = m.index + 1;
  const rest = note.slice(cut).trim();
  return rest.length < minRest ? { lead: note, rest: '' } : { lead: note.slice(0, cut), rest };
}

/**
 * A short label for a citation title: "Chen et al. Towards ... Nat Med (2024)" -> "Chen et al. 2024",
 * "Ilse, Tomczak & Welling. Attention-based ... (ICML 2018)" -> "Ilse, Tomczak & Welling 2018".
 * Non-citation titles (repositories, model cards, documentation pages) are returned as they are.
 */
export function shortCite(title: string): string {
  const etAl = /^(.+? et al\.)/.exec(title);
  const multi = !etAl ? /^([A-Z][\w'-]+(?:\s+[A-Z]\.)*(?:,\s*[A-Z][\w'-]+(?:\s+[A-Z]\.)*)*\s*&\s*[A-Z][\w'-]+(?:\s+[A-Z]\.)*)\.\s+/.exec(title) : null;
  const single = !etAl && !multi ? /^([A-Z][\w'-]+\s+(?:[A-Z]\.\s*)+)/.exec(title) : null;
  const who = (etAl?.[1] ?? multi?.[1] ?? single?.[1])?.trim();
  if (!who) return title;
  const cut = (etAl?.[0] ?? multi?.[0] ?? single?.[0])!.length;
  const tail = title.slice(cut);
  // arXiv ids start with YYMM, so "arXiv 2409.09173" or "arXiv 1802.04712" dates the preprint.
  const year =
    /\b(?:19|20)\d{2}\b/.exec(tail)?.[0] ??
    /arXiv:? ?(\d{2})\d{2}\.\d{4,5}/.exec(tail)?.[1]?.replace(/^/, '20');
  return year ? `${who} ${year}` : who;
}
