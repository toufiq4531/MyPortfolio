/**
 * Build a BibTeX entry from a publication record (see data/publications.js).
 * If the record has its own `bibtex` string, that is returned unchanged.
 */

const ENTRY_TYPE = { journal: 'article', conference: 'inproceedings', review: 'unpublished', progress: 'unpublished' };

// "M. Tofiqul Islam" -> "Islam, M. Tofiqul"
function bibName(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  const last = parts.pop();
  return `${last}, ${parts.join(' ')}`;
}

// Escape characters that have a meaning in BibTeX/LaTeX.
const esc = (s) => s.replace(/([&%$#_])/g, '\\$1');

export function citeKey(pub) {
  if (pub.bibkey) return pub.bibkey;
  const first = pub.authors[0].trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, '');
  const word = pub.title.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').find((w) => w.length > 3) || 'paper';
  return `${first}${pub.year || ''}${word}`;
}

export function toBibtex(pub) {
  if (pub.bibtex) return pub.bibtex.trim();

  const type = ENTRY_TYPE[pub.type] || 'misc';
  const fields = [
    ['title', `{${esc(pub.title)}}`],
    ['author', pub.authors.map(bibName).join(' and ')],
  ];
  if (type === 'article') fields.push(['journal', esc(pub.venue)]);
  if (type === 'inproceedings') fields.push(['booktitle', `Proceedings of the ${esc(pub.venue)}${pub.short ? ` (${pub.short})` : ''}`]);
  if (type === 'unpublished') {
    const note = pub.type === 'review' ? `Under review at ${pub.venue}` : `${pub.status || 'In progress'}${pub.venue && pub.venue !== 'Thesis' ? `, ${pub.venue}` : ' (thesis)'}`;
    fields.push(['note', esc(note)]);
  }
  if (pub.year) fields.push(['year', String(pub.year)]);
  if (pub.links?.doi) fields.push(['doi', pub.links.doi]);

  const body = fields.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`).join(',\n');
  return `@${type}{${citeKey(pub)},\n${body}\n}`;
}
