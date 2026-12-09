/**
 * Main page script.
 *  - renders the lists in index.html from the files in /data
 *  - theme toggle, header state, mobile menu, active nav link
 *  - publication filters and "Copy BibTeX"
 *  - scroll reveals (skipped when the user prefers reduced motion)
 * No dependencies. Everything is built with DOM APIs and textContent, so data can't inject markup.
 */
import { profile } from '../../data/profile.js';
import { publications, publicationTypes } from '../../data/publications.js';
import { projects } from '../../data/projects.js';
import { experience, education } from '../../data/experience.js';
import { research } from '../../data/research.js';
import { service, certifications } from '../../data/service.js';
import { skills } from '../../data/skills.js';
import { toBibtex } from './bibtex.js';
import { initShared, revealOnScroll, toast, copyText } from './shared.js';

/* Tiny element helper: h('a', { href, class: 'x' }, 'text', childNode) */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

const $ = (sel) => document.querySelector(sel);
const ext = (label) => [label, ' ', h('span', { class: 'arrow', 'aria-hidden': 'true' }, '↗')];

/* Research interests ------------------------------------------------------ */
function renderResearch() {
  const byId = Object.fromEntries(publications.map((p) => [p.id, p]));
  $('#interests').replaceChildren(
    ...research.map((r, i) =>
      h('li', { class: 'interest reveal', style: `--i:${i}` },
        h('h3', { class: 'interest__title' }, r.title),
        h('p', { class: 'interest__body' }, r.body),
        r.papers?.length
          ? h('p', { class: 'interest__refs' },
              r.papers.filter((id) => byId[id]).map((id) =>
                h('a', { class: 'chip', href: `#pub-${id}`, title: byId[id].title, dataset: { jump: id } },
                  shortTitle(byId[id].title))))
          : null,
      ),
    ),
  );
}

// "Who Actually Backported This? Inherited AI ..." -> "Who Actually Backported This?"
function shortTitle(t) {
  const m = t.match(/^[^:?]+\??/); // text up to the first ":" or "?" (keeping the "?")
  return m ? m[0].trim() : t;
}

/* Publications ------------------------------------------------------------ */
const pubState = { type: 'all', year: 'all' };

function authorsLine(authors) {
  const out = [];
  authors.forEach((a, i) => {
    if (i) out.push(i === authors.length - 1 ? ', and ' : ', ');
    out.push(a === profile.citationName ? h('span', { class: 'me' }, a) : a);
  });
  if (authors.length === 2) out[1] = ' and ';
  return out;
}

function renderPublications() {
  const list = $('#pubs');
  list.replaceChildren(
    ...publications.map((p) => {
      const L = p.links || {};
      const doiUrl = L.doi ? `https://doi.org/${L.doi}` : null;
      const main = L.pdf || doiUrl;
      const links = [
        L.pdf && h('a', { class: 'chip', href: L.pdf }, ...ext('PDF')),
        doiUrl && h('a', { class: 'chip', href: doiUrl }, ...ext('DOI')),
        L.code && h('a', { class: 'chip', href: L.code }, ...ext('Code')),
        L.slides && h('a', { class: 'chip', href: L.slides }, ...ext('Slides')),
      ];
      return h('li', { class: 'pub reveal', id: `pub-${p.id}`, dataset: { type: p.type, year: p.year ?? '' } },
        h('p', { class: 'pub__aside mono' },
          h('span', { class: 'pub__venue-short' }, p.short || publicationTypes[p.type]),
          p.year ? h('span', {}, p.year) : null),
        h('h3', { class: 'pub__title' }, main ? h('a', { href: main }, p.title) : p.title),
        h('p', { class: 'pub__authors' }, authorsLine(p.authors)),
        h('p', { class: 'pub__venue' },
          h('em', {}, p.venue),
          p.status ? h('span', { class: 'pub__status' }, p.status) : null),
        h('div', { class: 'pub__actions' },
          links,
          h('button', { class: 'chip', type: 'button', dataset: { bib: p.id }, 'aria-label': `Copy BibTeX for “${p.title}”` }, 'Copy BibTeX')),
      );
    }),
  );

  list.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-bib]');
    if (!btn) return;
    const pub = publications.find((p) => p.id === btn.dataset.bib);
    const ok = await copyText(toBibtex(pub));
    toast(ok ? 'BibTeX copied' : 'Could not copy. Your browser blocked the clipboard.');
    if (ok) {
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-done');
      setTimeout(() => { btn.textContent = 'Copy BibTeX'; btn.classList.remove('is-done'); }, 2000);
    }
  });

  renderPubFilters();
}

function renderPubFilters() {
  const typesPresent = Object.keys(publicationTypes).filter((t) => publications.some((p) => p.type === t));
  const years = [...new Set(publications.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);

  const group = (label, key, options) =>
    h('div', { class: 'filter-group', role: 'group', 'aria-label': `Filter by ${label.toLowerCase()}` },
      h('span', { class: 'filter-group__label mono', 'aria-hidden': 'true' }, label),
      options.map(([value, text, count]) =>
        h('button', {
          class: 'chip', type: 'button', 'aria-pressed': String(pubState[key] === value),
          dataset: { key, value: String(value) },
        }, text, count != null ? h('span', { class: 'count' }, ` ${count}`) : null)));

  const typeOpts = [['all', 'All', publications.length],
    ...typesPresent.map((t) => [t, publicationTypes[t], publications.filter((p) => p.type === t).length])];
  const yearOpts = [['all', 'All years', null], ...years.map((y) => [String(y), String(y), null])];

  const status = h('p', { class: 'filters__status mono', id: 'pub-status', role: 'status', 'aria-live': 'polite' });
  const box = $('#pub-filters');
  box.replaceChildren(group('Type', 'type', typeOpts), years.length ? group('Year', 'year', yearOpts) : null, status);

  box.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-key]');
    if (!b) return;
    pubState[b.dataset.key] = b.dataset.value;
    box.querySelectorAll(`button[data-key="${b.dataset.key}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyPubFilter();
  });
  applyPubFilter();
}

function applyPubFilter() {
  let shown = 0;
  document.querySelectorAll('#pubs .pub').forEach((li) => {
    const ok = (pubState.type === 'all' || li.dataset.type === pubState.type) &&
               (pubState.year === 'all' || li.dataset.year === pubState.year);
    li.hidden = !ok;
    if (ok) { shown++; li.classList.add('is-in'); }
  });
  $('#pub-status').textContent = `Showing ${shown} of ${publications.length}`;
  $('#pubs-empty').hidden = shown > 0;
}

// Research-interest chips jump to a paper: clear filters so it's visible, then flash it.
function wireJumps() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-jump]');
    if (!a) return;
    const li = document.getElementById(`pub-${a.dataset.jump}`);
    if (li?.hidden) {
      pubState.type = pubState.year = 'all';
      document.querySelectorAll('#pub-filters button[data-key]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.value === 'all')));
      applyPubFilter();
    }
    li?.classList.remove('is-flash');
    requestAnimationFrame(() => li?.classList.add('is-flash'));
  });
}

/* Projects ---------------------------------------------------------------- */
function renderProjects() {
  const featured = projects.filter((p) => p.featured);
  $('#projects-list').replaceChildren(
    ...featured.map((p, i) => {
      const [primary, ...rest] = p.links || [];
      return h('li', { class: 'project reveal' },
        h('span', { class: 'project__n mono', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
        h('h3', { class: 'project__title' }, primary ? h('a', { href: primary.url }, p.title) : p.title),
        h('p', { class: 'project__summary' }, p.summary),
        p.outcome ? h('p', { class: 'project__outcome' }, p.outcome) : null,
        h('div', { class: 'project__side' },
          h('ul', { class: 'project__meta', 'aria-label': 'Built with' }, p.stack.map((s) => h('li', { class: 'tag' }, s))),
          h('p', { class: 'project__links' },
            (p.links || []).map((l) => h('a', { class: 'chip', href: l.url, 'aria-label': `${l.label}: ${p.title}` }, ...ext(l.label))))),
      );
    }),
  );

  $('#more-projects').replaceChildren(
    ...projects.filter((p) => !p.featured).map((p) =>
      h('li', { class: 'reveal' },
        h('a', { href: p.links[0].url }, p.title),
        h('p', {}, p.summary),
        h('span', { class: 'mono', style: 'color:var(--ink-3)' }, p.stack.join(' · ')))),
  );
}

/* Timeline ---------------------------------------------------------------- */
function renderTimeline(sel, items) {
  $(sel).replaceChildren(
    ...items.filter((x) => !x.hidden).map((x) =>
      h('li', { class: `tl reveal${x.end ? '' : ' is-current'}` },
        h('p', { class: 'tl__when mono' }, `${x.start} – ${x.end || 'Present'}`),
        h('h4', { class: 'tl__role' }, x.role),
        h('p', { class: 'tl__org' }, x.org),
        x.place ? h('p', { class: 'tl__place' }, x.place) : null,
        x.detail ? h('p', { class: 'tl__detail' }, x.detail) : null)),
  );
}

/* Service, certifications, skills ---------------------------------------- */
function renderLists() {
  $('#service-list').replaceChildren(
    ...service.map((s) => h('li', { class: 'reveal' },
      h('span', { class: 't' }, s.role),
      h('span', { class: 's' }, s.org),
      s.when ? h('span', { class: 'w mono' }, s.when) : null)));

  $('#cert-list').replaceChildren(
    ...certifications.map((c) => h('li', { class: 'reveal' },
      c.url ? h('a', { class: 't', href: c.url }, c.title) : h('span', { class: 't' }, c.title),
      h('span', { class: 's' }, c.issuer))));

  $('#skills-list').replaceChildren(
    ...skills.map((g) => h('div', { class: 'skills__row reveal' },
      h('h4', { class: 'skills__group' }, g.group),
      h('ul', { class: 'skills__items', 'aria-label': g.group }, g.items.map((s) => h('li', { class: 'tag' }, s))))));
}

/* Contact ----------------------------------------------------------------- */
function renderContact() {
  const L = profile.links;
  const extra = [
    L.scholar && ['Google Scholar', L.scholar],
    L.orcid && ['ORCID', L.orcid],
  ].filter(Boolean);
  $('#contact-links').append(...extra.map(([t, u]) => h('li', {}, h('a', { class: 'link', href: u }, ...ext(t)))));

  $('#copy-email').addEventListener('click', async () => {
    toast((await copyText(profile.email)) ? 'Email address copied' : profile.email);
  });
}

/* Active nav link while scrolling ---------------------------------------- */
function trackSections() {
  const links = new Map([...document.querySelectorAll('.nav__link')].map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(en.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['research', 'publications', 'projects', 'experience', 'certifications', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

/* Boot -------------------------------------------------------------------- */
renderResearch();
renderPublications();
renderProjects();
renderTimeline('#experience-list', experience);
renderTimeline('#education-list', education);
renderLists();
renderContact();
wireJumps();
initShared();
trackSections();
revealOnScroll();
document.getElementById('year').textContent = new Date().getFullYear();

// If the page was opened with a hash that points at rendered content (e.g. #pub-...), scroll to it now.
if (location.hash.length > 1) {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}

// The hero graph is decorative: load it after the main content is ready.
const startGraph = () => import('./commit-graph.js').then((m) => m.mountCommitGraph(document.getElementById('graph')));
if ('requestIdleCallback' in window) requestIdleCallback(startGraph, { timeout: 1200 });
else setTimeout(startGraph, 300);
