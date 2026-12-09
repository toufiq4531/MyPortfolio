/**
 * extracurricular.html: renders the certificate galleries from data/activities.js
 * and opens a full-size image in a <dialog> lightbox.
 */
import { activities } from '../../data/activities.js';
import { initShared, revealOnScroll } from './shared.js';

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.filter(Boolean));
  return n;
}

// Section jump links
document.getElementById('jump').append(
  ...activities.map((s) => el('a', { className: 'chip', href: `#${s.id}`, textContent: s.title })),
);

// Sections + galleries. Section ids match the old page's anchors.
document.getElementById('sections').append(
  ...activities.map((s, si) => {
    const section = el('section', { className: 'section', id: s.id });
    section.setAttribute('aria-labelledby', `${s.id}-title`);
    const label = el('p', { className: 'section__label mono' },
      el('span', { className: 'n', textContent: String(si + 1).padStart(2, '0') }),
      el('span', { textContent: `${s.items.length} items` }));
    const title = el('h2', { className: 'section__title reveal', id: `${s.id}-title`, textContent: s.title });
    const intro = el('p', { className: 'section__intro reveal', textContent: s.intro });
    const grid = el('ul', { className: 'gallery' },
      ...s.items.map((it, i) => {
        const img = el('img', { src: it.thumb, alt: `${it.title} certificate, ${it.note}`, loading: 'lazy', decoding: 'async', width: 560, height: 420 });
        const btn = el('button', { type: 'button' }, img);
        btn.dataset.full = it.full;
        btn.dataset.title = `${it.title} · ${it.note}`;
        btn.setAttribute('aria-label', `View full size: ${it.title}, ${it.note}`);
        const li = el('li', { className: 'reveal' },
          el('figure', { className: 'cert' }, btn,
            el('figcaption', {},
              el('span', { className: 't', textContent: it.title }),
              el('span', { className: 'n mono', textContent: it.note }))));
        li.style.setProperty('--i', i % 4);
        return li;
      }));
    section.append(el('div', { className: 'wrap section__inner' }, label, el('div', { className: 'section__body' }, title, intro, grid)));
    return section;
  }),
);

// Lightbox
const dlg = document.getElementById('lightbox');
const dimg = document.getElementById('lightbox-img');
let opener = null;
document.getElementById('sections').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-full]');
  if (!b) return;
  opener = b;
  dimg.src = b.dataset.full;
  dimg.alt = b.dataset.title;
  document.getElementById('lightbox-title').textContent = b.dataset.title;
  dlg.showModal();
});
document.getElementById('lightbox-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // click on backdrop
dlg.addEventListener('close', () => { dimg.removeAttribute('src'); opener?.focus(); });

initShared();
revealOnScroll();
document.getElementById('year').textContent = new Date().getFullYear();

// Jump to the old-style anchor (e.g. extracurricular.html#sports) once the sections exist.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
