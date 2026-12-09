/**
 * Hero visual: a small, live git history.
 *
 * Commits keep landing on `main`. Every fourth one is a fix written with an AI
 * assistant (dashed ring = "Co-authored-by" trailer). That fix is then
 * cherry-picked back to release/2.x and on to release/1.x, and the copies keep
 * the trailer. It's a quiet nod to the backports paper.
 *
 * Plain SVG + CSS transitions, about 40 nodes on screen at most. The loop stops when the
 * graph is off-screen or the tab is hidden, and never starts if the visitor
 * prefers reduced motion (a still frame is drawn instead).
 */

const NS = 'http://www.w3.org/2000/svg';
const TICK_MS = 2600;

const MESSAGES = [
  'refactor: split diff parser', 'feat: add retry to fetcher', 'test: cover rename detection',
  'docs: update changelog', 'perf: cache blame lookups', 'feat: support merge commits',
  'refactor: tidy config loader', 'chore: bump dependencies', 'test: add backport fixtures',
];
const FIXES = [
  'fix: handle empty hunks', 'fix: off-by-one in line map', 'fix: null author on squash',
  'fix: escape paths with spaces', 'fix: race in index lock',
];

/* Small seeded PRNG so the history looks the same on every visit. */
function prng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function svg(tag, attrs = {}, parent) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  parent?.append(el);
  return el;
}

export function mountCommitGraph(figure) {
  if (!figure) return;
  const root = figure.querySelector('svg');
  const caption = figure.querySelector('.graph__caption');
  const tip = figure.querySelector('.graph__tip');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W, H, gap, labelW, lanesY, track, headLabel, step, timer, rand, running = false, visible = true;
  const commits = []; // { el, x, lane, hash, msg, ai, from }

  const hash = () => Array.from({ length: 7 }, () => '0123456789abcdef'[Math.floor(rand() * 16)]).join('');
  const LANES = ['main', 'release/2.x', 'release/1.x'];

  /* Build the static frame: lanes, labels, and an empty track ---------------- */
  function build() {
    root.replaceChildren();
    commits.length = 0;
    rand = prng(4531);
    W = root.clientWidth;
    H = root.clientHeight;
    const narrow = W < 640;
    gap = narrow ? 42 : 58;
    labelW = narrow ? 84 : 112;
    lanesY = [H * 0.26, H * 0.55, H * 0.8].map(Math.round);
    root.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const defs = svg('defs', {}, root);
    const grad = svg('linearGradient', { id: 'graph-fade', x1: '0', x2: '1' }, defs);
    const solidStop = svg('stop', { offset: '0.72', style: 'stop-color:var(--paper);stop-opacity:1' }, grad);
    svg('stop', { offset: '1', style: 'stop-color:var(--paper);stop-opacity:0' }, grad);

    lanesY.forEach((y, i) => svg('line', { class: `lane${i ? '' : ' lane--main'}`, x1: 0, x2: W, y1: y, y2: y }, root));

    track = svg('g', { class: 'track' }, root);
    headLabel = svg('text', { class: 'lane-label', 'text-anchor': 'middle' }, track);
    headLabel.textContent = 'HEAD';

    // Line the labels up with the page's text column.
    const wrap = document.querySelector('.hero .wrap');
    const labelX = wrap
      ? Math.round(wrap.getBoundingClientRect().left + parseFloat(getComputedStyle(wrap).paddingLeft) - root.getBoundingClientRect().left)
      : 16;

    // Labels sit on top of a fade so commits slide "under" them.
    // Solid behind the labels, then a 48px fade.
    const fadeW = labelX + labelW + 48;
    solidStop.setAttribute('offset', ((labelX + labelW) / fadeW).toFixed(3));
    svg('rect', { x: 0, y: 0, width: fadeW, height: H, fill: 'url(#graph-fade)' }, root);
    LANES.forEach((name, i) => {
      const t = svg('text', { class: 'lane-label', x: labelX, y: lanesY[i] + 4 }, root);
      t.textContent = name;
    });

    // Seed enough history to fill the width, without animation.
    const visibleSlots = Math.ceil(W / gap) + 2;
    step = 0;
    for (let i = 0; i < visibleSlots; i++) advance(false);
    placeTrack(false);
  }

  const xOf = (k) => k * gap;
  function placeTrack(animate) {
    const tx = W - gap * (W < 640 ? 1.5 : 3) - xOf(step);
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(${tx}px)`;
    if (!animate) track.getBoundingClientRect(); // flush so the next transition runs
  }

  function addCommit({ k, lane, ai = false, fix = false, from = null, animate }) {
    const x = xOf(k), y = lanesY[lane];
    const g = svg('g', { class: `commit${animate ? ' is-new' : ''}` }, track);
    if (ai) svg('circle', { class: 'ai-ring', cx: x, cy: y, r: 10 }, g);
    const cls = from ? 'node node--pick' : fix ? 'node node--fix' : lane === 0 ? 'node node--main' : 'node';
    svg('circle', { class: cls, cx: x, cy: y, r: lane === 0 ? 5 : 4.5 }, g);
    const c = {
      el: g, x, lane, ai, from,
      hash: hash(),
      msg: from ? from.msg : fix ? FIXES[Math.floor(rand() * FIXES.length)] : MESSAGES[Math.floor(rand() * MESSAGES.length)],
    };
    commits.push(c);
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => g.classList.remove('is-new')));
    return c;
  }

  /* A cherry-pick: dashed curve drawn in, a spark travels it, the copy lands. */
  function pick(src, toLane, dk, animate) {
    const x1 = src.x, y1 = lanesY[src.lane];
    const x2 = src.x + dk * gap, y2 = lanesY[toLane];
    const mx = (x2 - x1) * 0.55;
    const path = svg('path', { class: 'pick', d: `M${x1} ${y1} C${x1 + mx} ${y1} ${x2 - mx} ${y2} ${x2} ${y2}` }, track);
    track.insertBefore(path, track.firstChild.nextSibling); // keep curves under the nodes

    const land = () => {
      const copy = addCommit({ k: x2 / gap, lane: toLane, ai: src.ai, from: src, animate });
      if (animate) {
        caption.innerHTML = '';
        caption.append('cherry-pick ', Object.assign(document.createElement('b'), { textContent: src.hash }),
          ` → ${LANES[toLane]}`, W < 640 ? '' : ' · AI co-author trailer kept');
      }
      return copy;
    };
    if (!animate) return Promise.resolve(land());

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    const spark = svg('circle', { class: 'spark', r: 3 }, track);
    const t0 = performance.now(), dur = 850;
    return new Promise((resolve) => {
      const frame = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const pt = path.getPointAtLength(len * e);
        spark.setAttribute('cx', pt.x);
        spark.setAttribute('cy', pt.y);
        path.style.strokeDashoffset = `${len * (1 - e)}`;
        if (p < 1) requestAnimationFrame(frame);
        else {
          spark.remove();
          path.style.strokeDasharray = '';   // fall back to the CSS dash pattern
          path.style.strokeDashoffset = '';
          resolve(land());
        }
      };
      requestAnimationFrame(frame);
    });
  }

  /* One step of history ------------------------------------------------------ */
  function advance(animate) {
    step++;
    const fix = step % 4 === 0;
    const c = addCommit({ k: step, lane: 0, fix, ai: fix, animate });
    headLabel.setAttribute('x', c.x);
    headLabel.setAttribute('y', lanesY[0] - 14);

    if (fix) {
      const go = async () => {
        const a = await pick(c, 1, 0.5, animate);
        if (animate) await new Promise((r) => setTimeout(r, 250));
        await pick(a, 2, 0.5, animate);
      };
      animate ? setTimeout(go, 450) : go();
    }
    if (animate) prune();
  }

  // Drop anything that has scrolled out past the labels.
  function prune() {
    const minX = xOf(step) - (W + gap * 4);
    for (let i = commits.length - 1; i >= 0; i--) {
      if (commits[i].x < minX) { commits[i].el.remove(); commits.splice(i, 1); }
    }
    track.querySelectorAll('path.pick').forEach((p) => {
      const m = /^M(-?[\d.]+)/.exec(p.getAttribute('d'));
      if (m && +m[1] < minX) p.remove();
    });
  }

  /* Loop control --------------------------------------------------------------- */
  function tick() {
    advance(true);
    placeTrack(true);
    timer = setTimeout(tick, TICK_MS);
  }
  function play() {
    if (still || running || !visible || document.hidden) return;
    running = true;
    timer = setTimeout(tick, 900);
  }
  function pause() {
    running = false;
    clearTimeout(timer);
  }

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? play() : pause(); }).observe(figure);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));

  let resizeT;
  new ResizeObserver(() => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (Math.abs(root.clientWidth - W) < 2 && Math.abs(root.clientHeight - H) < 2) return;
      pause(); build(); play();
    }, 150);
  }).observe(root);

  /* Hover: show the nearest commit's details ---------------------------------- */
  let hoverRaf, hovered = null;
  figure.addEventListener('pointermove', (e) => {
    cancelAnimationFrame(hoverRaf);
    hoverRaf = requestAnimationFrame(() => {
      const box = figure.getBoundingClientRect();
      let best = null, bestD = 18;
      for (const c of commits) {
        const r = c.el.lastChild.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY);
        if (d < bestD) { bestD = d; best = { c, x: r.left + r.width / 2 - box.left, y: r.top - box.top }; }
      }
      if (hovered && hovered !== best?.c) hovered.el.classList.remove('is-hover');
      if (!best) { tip.classList.remove('is-on'); hovered = null; return; }
      hovered = best.c;
      hovered.el.classList.add('is-hover');
      const { c } = best;
      tip.innerHTML = '';
      const line = (cls, text) => Object.assign(document.createElement('span'), { className: cls, textContent: text });
      tip.append(
        line('h', `${c.hash}  ${LANES[c.lane]}`), document.createElement('br'),
        line('m', c.msg),
        c.ai ? line('t', 'Co-authored-by: AI assistant') : '',
        c.from ? line('t', `(cherry picked from commit ${c.from.hash})`) : '',
      );
      tip.style.left = `${Math.min(Math.max(best.x, 110), box.width - 110)}px`;
      tip.style.top = `${best.y}px`;
      tip.classList.add('is-on');
    });
  });
  figure.addEventListener('pointerleave', () => {
    tip.classList.remove('is-on');
    hovered?.el.classList.remove('is-hover');
    hovered = null;
  });

  build();
  if (still) {
    caption.textContent = 'fixes on main, cherry-picked to release branches';
  } else {
    caption.textContent = 'live: new commits on main';
    play();
  }
}
