// The home page: the portfolio as one plain, scrollable page, for people who have a minute rather than ten.
// Everything comes from data/town.js (English) and data/town.th.js (Thai), the same files the 3D town reads,
// so a project added there shows up here and in town.html without touching this file.

import { site, places as allPlaces, tour } from '../data/town.js';
import { t, tp, ts, skillLabel, getLang, setLangValue } from './i18n.js';
import { initAnalytics, track } from './analytics.js';
import { SKILLS, evidence } from './skills.js';
import { th as TH } from '../data/town.th.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// `hidden: true` in data/town.js keeps a project off this page too
const places = allPlaces.filter((p) => !p.hidden);
const byId = new Map(places.map((p) => [p.id, p]));
const jobs = places.filter((p) => p.kind === 'work');
const schools = places.filter((p) => p.kind === 'education');
// newest first: the tour lists the work in the order it happened
const order = new Map([...tour].reverse().map((id, i) => [id, i]));
const projects = places.filter((p) => p.kind === 'project').sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));

// ?to=Company&role=backend links (made for the 3D town) work here too: a greeting, why I fit the role, and the
// projects that fit it first. Rendered with textContent only, never as HTML.
const params = new URLSearchParams(location.search);
const company = (params.get('to') ?? '')
  .replace(/[^\p{L}\p{M}\p{N} .,&'’()+-]/gu, '')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, 40);
const role = site.pitch?.[params.get('role')] ? params.get('role') : null;
const pitchRole = role ?? 'fullstack';
const featured = ((role ? null : site.featured) ?? site.pitch?.[pitchRole]?.picks ?? []).map((id) => byId.get(id)).filter((p) => p?.kind === 'project');
// More projects: client work first, then demos, my own projects and designs (`type` in data/town.js), newest first
// within each. University work waits under "Earlier work" at the end.
const TYPES = ['client', 'demo', 'personal', 'design'];
const typeRank = (p) => (TYPES.includes(p.type) ? TYPES.indexOf(p.type) : TYPES.length);
const sorted = projects.filter((p) => !featured.includes(p)).sort((a, b) => typeRank(a) - typeRank(b));
const earlier = sorted.filter((p) => p.type === 'university');
const recent = sorted.filter((p) => p.type !== 'university');
const others = [...recent, ...earlier];
const num = (i) => String(i + 1);

// Motion is small and optional: none of it runs when the visitor asks for less.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fineHover = matchMedia('(hover: hover) and (pointer: fine)');

// Optional media (loop clips, full-page screenshots, the town preview) may not be in place yet: ask once per file.
const heads = new Map();
function exists(src) {
  if (!heads.has(src)) heads.set(src, fetch(src, { method: 'HEAD' }).then((r) => r.ok).catch(() => false));
  return heads.get(src);
}

let resumeOk = false;

// el('p', { class: 'x', text: 'hi' }, child, [children]). Falsy children are skipped.
function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false || kid === '') continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

const storage = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode: it just won't be remembered */
    }
  },
};

const title = (p) => tp(p, 'title');
const isVideo = (m) => m.type === 'video' || /\.(mp4|webm|mov)$/i.test(m.src);
const isPdf = (m) => m.type === 'pdf' || /\.pdf$/i.test(m.src);
const media = (p) => p.media?.images ?? [];
const viewable = (p) => media(p).filter((m) => !isPdf(m)); // what the viewer can show: pictures and video
const cover = (p) => viewable(p).find((m) => !isVideo(m));
const stackOf = (p, n = 99) => [...new Set((p.layers ?? []).flatMap((l) => l.items))].slice(0, n);
const out = { target: '_blank', rel: 'noopener' };
const since = (p) => String(tp(p, 'period') ?? '').split(/\s+[–-]\s+/)[0];

// Every screenshot has a 560px-wide copy in a sm/ folder beside it (tools/make-thumbs.py), for the small places
// it shows up: thumbnails, cards. The full image loads only where it is shown large, or in the viewer.
const smallOf = (src) => src.replace(/\/([^/]+)\.(png|webp|jpe?g)$/i, '/sm/$1.webp');
const srcsetOf = (src) => `${smallOf(src)} 560w, ${src} 1440w`;
// a picture fades in once it has loaded, over the paper-toned box that holds its place
const shown = (e) => e.currentTarget.classList.add('is-in');

// "Jul 2025 – Present" → months from then until today, for the "1.5 years" on the first screen
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
function yearsSince(period) {
  const m = /([a-z]{3})[a-z]*\.?\s+(\d{4})/i.exec(String(period ?? ''));
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  if (month < 0) return null;
  const now = new Date();
  const months = (now.getFullYear() - Number(m[2])) * 12 + now.getMonth() - month;
  return Math.max(0.5, Math.round(months / 6) / 2); // to the nearest half year
}

// ---------- shared pieces ----------
function resumeButton(cls) {
  return resumeOk
    ? el('a', { class: cls, href: site.resume, download: true, 'data-resume': true, text: t('btn.resume'), onclick: () => track('resume/download') })
    : el('button', { class: cls, type: 'button', 'data-resume': true, text: t('btn.printCv'), onclick: () => (track('cv/print'), window.print()) });
}

function langButton() {
  return el('button', { class: 'btn btn-quiet btn-sm', type: 'button', lang: getLang() === 'th' ? 'en' : 'th', 'aria-label': t('nav.langLabel'), text: t('nav.lang'), onclick: () => setLang(getLang() === 'th' ? 'en' : 'th') });
}

// The tools' own logos (assets/icons, fetched once with the design skill's icons.mjs; trademarks of their owners).
// Tools whose logo is only their name written out (Go, PHP, Express, jQuery, SQLite, SQLAlchemy) show the name alone.
const LOGOS = {
  'next.js': 'nextjs-icon', typescript: 'typescript-icon', 'tailwind css': 'tailwindcss-icon', gin: 'gin', fastapi: 'fastapi-icon',
  postgresql: 'postgresql', redis: 'redis', react: 'react', 'tanstack query': 'tanstack', python: 'python', websocket: 'websocket',
  'line messaging api': 'line', javascript: 'javascript', html: 'html-5', css: 'css', 'node.js': 'nodejs-icon', nestjs: 'nestjs',
  n8n: 'n8n-icon', 'owasp zap': 'owasp', angular: 'angular-icon', 'angular material': 'angular-icon', 'chart.js': 'chartjs', jwt: 'jwt-icon',
  docker: 'docker-icon', 'docker compose': 'docker-icon', nginx: 'nginx', mysql: 'mysql-icon', 'mysql / mariadb': 'mariadb-icon', jinja2: 'jinja',
  flask: 'flask', bootstrap: 'bootstrap', django: 'django-icon', celery: 'celery', zod: 'zod',
  'c#': 'c-sharp', 'asp.net core': 'dotnet', 'ef core': 'dotnet', prisma: 'prisma', openai: 'openai-icon', dialogflow: 'dialogflow',
  figma: 'figma', 'socket.io': 'socket.io', vercel: 'vercel-icon', git: 'git-icon', github: 'github-icon', xampp: 'xampp',
  'adobe photoshop': 'adobe-photoshop', laravel: 'laravel', 'laravel sanctum': 'laravel', 'laravel reverb': 'laravel', vite: 'vite-icon',
};
// "Next.js 16" → "Next.js", "SQLite, one per organisation" → "SQLite", "Socket.IO (realtime)" → "Socket.IO"
const toolName = (x) => x.replace(/\s*\(.*?\)/g, '').replace(/,.*$/, '').replace(/\s*\+.*$/, '').replace(/\s+v?\d+(\.\d+)*$/, '').trim();
const DEMO_ONLY = /simulated|recorded|localstorage|static export|broadcastchannel|optional/i;

function chips(items, n = 99) {
  const names = [...new Set(items.filter((x) => !DEMO_ONLY.test(x)).map(toolName))].slice(0, n);
  return el(
    'ul',
    { class: 'chips' },
    names.map((x) => el('li', { class: 'chip' }, chipFace(x))),
  );
}

// a tool's logo (decorative: its name is written beside it) and its name
function chipFace(x) {
  const logo = LOGOS[x.toLowerCase()];
  return [logo && el('img', { src: `assets/icons/${logo}.svg`, alt: '', width: 18, height: 18, loading: 'lazy' }), x];
}

// Red means "press this", and each screen has one: the résumé on the first screen, email in the contact block.
function reachButtons({ copy = false, resume = false } = {}) {
  return el(
    'div',
    { class: 'actions' },
    resume && resumeButton('btn btn-solid'),
    site.email && el('a', { class: `btn ${resume ? 'btn-line' : 'btn-solid'}`, href: `mailto:${site.email}`, text: t('btn.email'), onclick: () => track('contact/email') }),
    copy && site.email && el('button', { class: 'btn btn-line', type: 'button', text: t('home.copy'), onclick: copyEmail }),
    site.linkedin && el('a', { class: 'btn btn-line', href: site.linkedin, ...out, text: 'LinkedIn', onclick: () => track('contact/linkedin') }),
    el('a', { class: 'btn btn-line', href: site.github, ...out, text: 'GitHub', onclick: () => track('contact/github') }),
  );
}

async function copyEmail(e) {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(site.email);
    btn.textContent = t('home.copied');
    setTimeout(() => (btn.textContent = t('home.copy')), 1800);
  } catch {
    /* no clipboard access: the address is printed right above the button */
  }
}

function section(id, heading, sub, ...content) {
  return el(
    'section',
    { class: `band band-${id}`, id, 'aria-labelledby': `${id}-title` },
    el('div', { class: 'wrap' }, el('header', { class: 'band-head' }, el('h2', { id: `${id}-title`, text: heading }), sub && el('p', { class: 'band-sub', text: sub })), ...content),
  );
}

// ---------- first screen ----------
// Who, how senior, where, and what I'm looking for: the four things HR checks first, before any project.
function hero() {
  const job = jobs[0];
  const school = schools[0];
  const edu = ts(site, 'education');
  const years = job ? yearsSince(job.period) : null;
  const name = site.fullName ?? site.name;
  const reach = [site.email, site.linkedin?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), site.github.replace(/^https?:\/\//, '')].filter(Boolean);
  const basics = [years && t('home.basics.years', { n: years }), ts(site, 'based'), ts(site, 'openTo') && t('home.basics.open', { roles: ts(site, 'openTo') })].filter(Boolean);
  const stats = ts(site, 'proof') ?? [];
  return el(
    'section',
    { class: 'hero', id: 'top', 'aria-labelledby': 'hero-title' },
    el(
      'div',
      { class: 'wrap hero-inner' },
      el('div', { class: 'hero-top' }, company ? el('p', { class: 'hello', text: t('home.hello', { company }) }) : el('span'), el('div', { class: 'hero-actions' }, langButton())),
      el(
        'div',
        { class: 'hero-main' },
        el(
          'div',
          { class: 'hero-text' },
          el('h1', { id: 'hero-title' }, el('span', { class: 'hero-name' }, name, site.nickname && el('span', { class: 'hero-nick', text: ` (${site.nickname})` })), el('span', { class: 'hero-role', text: ts(site, 'role') })),
          basics.length ? el('ul', { class: 'hero-basics' }, basics.map((x) => el('li', { text: x }))) : null,
          el('p', { class: 'hero-lead', text: ts(site, 'headline') }),
          el(
            'dl',
            { class: 'hero-facts' },
            job && el('div', {}, el('dt', { text: t('home.fact.now') }), el('dd', {}, logo(job, 'fact-logo'), `${tp(job, 'tagline')}, ${title(job)} (${t('home.fact.since', { period: since(job) })})`)),
            edu && el('div', {}, el('dt', { text: t('home.fact.edu') }), el('dd', {}, logo(school, 'fact-logo'), `${edu.degree}, ${school ? title(school) : edu.school}`)),
          ),
          reachButtons({ resume: true }),
          el('a', { class: 'link hero-town', href: 'town.html', onclick: () => track('town/enter-hero'), text: `${t('home.townHero')} →` }),
          el('p', { class: 'print-only print-contact', text: reach.join('   |   ') }),
        ),
        site.photo && el('figure', { class: 'hero-portrait' }, el('img', { src: site.photo, width: 800, height: 800, alt: t('home.photoAlt', { name }), fetchpriority: 'high' })),
      ),
      stats.length ? el('ul', { class: 'hero-proof' }, stats.map((x) => el('li', { class: 'stat' }, el('strong', { text: x.value }), el('span', { text: x.label })))) : null,
    ),
  );
}

// ---------- ?to=Company: why I fit the role ----------
function fit() {
  if (!company && !role) return null;
  const pitch = site.pitch?.[pitchRole];
  const points = ts(site, 'pitch')?.[pitchRole]?.points ?? pitch?.points;
  if (!points?.length) return null;
  return el(
    'section',
    { class: 'fit', 'aria-labelledby': 'fit-title' },
    el('div', { class: 'wrap fit-inner' }, el('h2', { id: 'fit-title', text: t('home.fit.title', { role: t(`role.${pitchRole}`) }) }), el('ol', {}, points.map((x) => el('li', { text: x })))),
  );
}

// ---------- projects ----------
function shot(p, cls) {
  const c = cover(p);
  if (!c) return el('div', { class: `${cls} shot-type`, 'aria-hidden': 'true' }, el('span', { text: tp(p, 'short') ?? title(p) }));
  const i = viewable(p).indexOf(c);
  const btn = el(
    'button',
    { class: cls, type: 'button', title: t('img.open'), onclick: () => openViewer(p, i) },
    el('img', { src: smallOf(c.src), alt: altOf(p, c), loading: 'lazy', decoding: 'async', width: 560, height: 350, onload: shown, onerror: shown }),
  );
  if (p.full) hoverScroll(btn, smallOf(p.full));
  return btn;
}

// A live website's card: pointed at (or focused from the keyboard), the whole page scrolls past slowly, top to
// bottom, and goes back on leaving. The full-page picture loads on the first hover only, and when it is missing
// the card just keeps its still. The movement itself is CSS (.has-full in css/home.css).
function hoverScroll(btn, src) {
  let state = 'idle';
  const measure = (img) => {
    const dist = Math.max(0, img.offsetHeight - btn.clientHeight);
    btn.style.setProperty('--scroll', `${-dist}px`);
    btn.style.setProperty('--scroll-time', `${Math.min(14, Math.max(2, dist / 160)).toFixed(1)}s`);
  };
  const start = (e) => {
    if (reduced.matches || btn.classList.contains('is-loop')) return;
    if (e.type === 'focus' ? !btn.matches(':focus-visible') : !fineHover.matches) return;
    if (state === 'ready') return measure($('.shot-full', btn));
    if (state !== 'idle') return;
    state = 'loading';
    const img = el('img', { class: 'shot-full', src, alt: '', 'aria-hidden': 'true', decoding: 'async' });
    img.addEventListener('load', () => {
      state = 'ready';
      btn.classList.add('has-full'); // first, so the still's hover zoom never reaches the new picture
      btn.append(img);
      measure(img);
    }, { once: true });
    img.addEventListener('error', () => (state = 'missing'), { once: true });
  };
  btn.addEventListener('pointerenter', start);
  btn.addEventListener('focus', start);
}

// Selected work: a short silent clip in place of the first screenshot (`media.loop` in data/town.js). The still
// stays underneath, so a missing or broken clip leaves the page as it was. It plays only while on screen.
const clipWatch = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    }
  },
  { threshold: 0.25 },
);

function loopClip(p, btn, still) {
  const loop = p.media?.loop;
  if (!loop?.src || reduced.matches) return;
  // the poster is asked for only once the clip is known to be there
  exists(loop.src).then(async (ok) => {
    if (!ok) return;
    const hasPoster = loop.poster ? await exists(loop.poster) : false;
    if (!btn.isConnected || reduced.matches) return;
    const v = el('video', { class: 'shot-loop', src: loop.src, poster: hasPoster ? loop.poster : still.src, muted: true, loop: true, playsinline: true, preload: 'none', 'aria-hidden': 'true' });
    v.muted = true;
    v.addEventListener('error', () => {
      clipWatch.unobserve(v);
      v.remove();
      btn.classList.remove('is-loop');
      btn.removeAttribute('aria-label');
    }, { once: true });
    btn.classList.add('is-loop');
    btn.setAttribute('aria-label', t('img.loop', { title: title(p) }));
    btn.append(v);
    clipWatch.observe(v);
  });
}

function links(p) {
  const v = viewable(p);
  const video = v.findIndex(isVideo);
  const pdf = media(p).find(isPdf);
  const shots = v.filter((m) => !isVideo(m)).length;
  const go = (kind) => () => track(`link/${p.id}/${kind}`);
  const list = [
    p.links?.live && el('a', { class: 'link', href: p.links.live, ...out, text: t(p.links.staging ? 'btn.staging' : 'btn.live'), onclick: go('live') }),
    p.links?.design && el('a', { class: 'link', href: p.links.design, ...out, text: t('btn.design'), onclick: go('design') }),
    p.links?.repo && el('a', { class: 'link', href: p.links.repo, ...out, text: `${t('btn.code')} ↗`, onclick: go('repo') }),
    video >= 0 && el('button', { class: 'link', type: 'button', text: t('home.card.video'), onclick: () => openViewer(p, video) }),
    shots > 0 && el('button', { class: 'link', type: 'button', text: shots > 1 ? t('home.card.shots', { n: shots }) : t('home.card.shot'), onclick: () => openViewer(p, v.indexOf(cover(p))) }),
    pdf && el('a', { class: 'link', href: pdf.src, ...out, text: t('home.card.pdf'), onclick: go('pdf') }),
  ].filter(Boolean);
  return list.length ? el('div', { class: 'links' }, list) : null;
}

// The long version, folded away: the summary, the highlights, the tools and the story behind the build.
// Everything technical lives here, so the part shown first can stay in plain words.
// On a small card the "why" opens first in here, so the cards stay short; a featured project shows it outright.
function details(p, { why = false } = {}) {
  const reason = why && whyOf(p, 'why');
  const lead = tp(p, 'summary') && el('p', { class: 'summary', text: tp(p, 'summary') });
  const rest = tp(p, 'highlights') ?? [];
  const tools = stackOf(p);
  const s = tp(p, 'story');
  const beats = s ? ['problem', 'choice', 'result'].filter((k) => s[k]) : [];
  if (!reason && !lead && !rest.length && !beats.length && !tools.length) return null;
  return el(
    'details',
    { class: 'more', ontoggle: (e) => e.currentTarget.open && track(`details/${p.id}`) },
    el('summary', { text: t(reason ? 'home.card.whyHow' : 'home.card.details') }),
    el(
      'div',
      { class: 'more-body' },
      reason,
      lead,
      rest.length ? el('ul', { class: 'bullets' }, rest.map((h) => el('li', { text: h }))) : null,
      tools.length ? el('div', { class: 'more-stack' }, el('p', { class: 'more-label', text: t('home.stack') }), chips(tools)) : null,
      beats.length ? el('dl', { class: 'story' }, beats.flatMap((k) => [el('dt', { text: t(`story.${k}`) }), el('dd', { text: s[k] })])) : null,
    ),
  );
}

// One large screenshot over a row of three; each opens the viewer on its own picture.
function gallery(p) {
  const all = viewable(p);
  const pics = all.filter((m) => !isVideo(m)).slice(0, 4);
  if (!pics.length) return shot(p, 'shot feature-shot');
  const pic = (m, cls, big) =>
    el(
      'button',
      { class: `shot ${cls}`, type: 'button', title: t('img.open'), onclick: () => openViewer(p, all.indexOf(m)) },
      el('img', {
        src: big ? m.src : smallOf(m.src),
        srcset: big ? srcsetOf(m.src) : null,
        sizes: big ? '(max-width: 820px) 100vw, 720px' : null,
        alt: altOf(p, m),
        loading: 'lazy',
        decoding: 'async',
        width: big ? 1440 : 560,
        height: big ? 900 : 350,
        onload: shown,
        onerror: shown,
      }),
    );
  const [first, ...others] = pics;
  const main = pic(first, 'gallery-main', true);
  if (p.full) hoverScroll(main, p.full);
  loopClip(p, main, $('img', main));
  return el('div', { class: 'gallery' }, main, others.length ? el('div', { class: `gallery-row n${others.length}` }, others.map((m) => pic(m, 'gallery-thumb', false))) : null);
}

const capOf = (m) => (typeof m.caption === 'string' ? m.caption : m.caption?.[getLang()] ?? m.caption?.en ?? '');
// every screenshot says what it shows: "Dark Grill: Kitchen display", or at least whose it is
function altOf(p, m) {
  if (capOf(m)) return `${title(p)}: ${capOf(m)}`;
  const n = viewable(p).filter((x) => !isVideo(x)).indexOf(m);
  return n > 0 ? t('img.shotNOf', { n: n + 1, title: title(p) }) : t('img.shotOf', { title: title(p) });
}

// Why a business needs this kind of system (or, for coursework, the problem it explored): read before the features
const whyOf = (p, cls) => tp(p, 'why') && el('p', { class: cls }, el('span', { class: 'why-label', text: t('section.why') }), ' ', tp(p, 'why'));

// Client, Demo, Personal, Design or University, above the project's name
const typeTag = (p) => p.type && el('span', { class: `type-tag type-${p.type}`, text: t(`type.${p.type}`) });

// A featured project: screenshots on one side; on the other, in plain words, what I did, who it is for and
// what came of it. The technical story waits behind "How I built it".
function feature(p, i) {
  const brief = tp(p, 'brief') ?? (tp(p, 'highlights') ?? []).slice(0, 3);
  return el(
    'article',
    { class: 'feature reveal', id: p.id, 'aria-labelledby': `${p.id}-title` },
    gallery(p),
    el(
      'div',
      { class: 'feature-text' },
      el('header', { class: 'feature-head' }, el('p', { class: 'feature-eyebrow' }, el('span', { class: 'num', text: num(i) }), typeTag(p)), el('h3', { id: `${p.id}-title`, text: title(p) }), el('p', { class: 'tagline', text: tp(p, 'tagline') })),
      whyOf(p, 'why why-feature'),
      brief.length ? el('ul', { class: 'bullets' }, brief.map((h) => el('li', { text: h }))) : null,
      links(p),
      details(p),
    ),
  );
}

// Every other project: a small card, picture first.
function card(p) {
  return el('li', { class: 'card reveal', id: p.id }, shot(p, 'shot card-shot'), typeTag(p), el('h4', { text: title(p) }), el('p', { class: 'tagline', text: tp(p, 'tagline') }), links(p), details(p, { why: true }));
}

// ---------- searching "More projects" ----------
// HR types a skill, a tool or a job title. A card matches on its own words in English and Thai, on the skills
// js/skills.js credits it with (so "golang", "nodejs", "postgres" or ".NET" find the right cards), on the job
// titles those skills add up to, and on an optional `tags: [...]` list in data/town.js. None of it is shown.
const ROLE_WORDS = [
  { role: 'fullstack', words: ['full stack', 'fullstack', 'full-stack', 'ฟูลสแตก', 'ฟูลสแต็ก', 'ฟูลสแตค'] },
  { role: 'frontend', words: ['front end', 'frontend', 'front-end', 'ฟรอนต์เอนด์', 'ฟรอนท์เอนด์', 'ฟร้อนเอนด์', 'หน้าบ้าน'], skills: ['React', 'Next.js', 'Angular', 'Vue', 'Tailwind CSS', 'Bootstrap', 'HTML & CSS'] },
  { role: 'backend', words: ['back end', 'backend', 'back-end', 'แบ็กเอนด์', 'แบ็คเอนด์', 'แบคเอนด์', 'หลังบ้าน'], skills: ['Node.js', 'NestJS', 'Express', 'Django', 'FastAPI', 'Flask', 'ASP.NET / .NET', 'Laravel', 'Spring Boot', 'Go', 'PHP'] },
  { role: 'ai', words: ['machine learning', 'ปัญญาประดิษฐ์', 'แมชชีนเลิร์นนิง', 'เอไอ', 'ai', 'ml', 'llm', 'nlp'], skills: ['Machine learning / NLP', 'AI / LLM', 'Chatbots / NLU'] },
  { role: 'security', words: ['cyber security', 'cybersecurity', 'security', 'appsec', 'pentest', 'ความปลอดภัย', 'ไซเบอร์'], skills: ['Web security / OWASP', 'Auth (JWT / OAuth / 2FA)'] },
  { role: 'mobile', words: ['mobile', 'android', 'ios', 'แอปมือถือ', 'โมบาย'], skills: ['React Native', 'Flutter', 'Kotlin', 'Swift'] },
  { role: 'devops', words: ['devops', 'infrastructure', 'ดีพลอย'], skills: ['Docker', 'Kubernetes', 'Nginx', 'CI/CD', 'Cloud (AWS / GCP / Azure)', 'Linux'] },
  { role: 'database', words: ['database', 'ฐานข้อมูล'], skills: ['SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis'] },
];
// a project built with these uses JavaScript, even when its stack names only the framework
const MEANS_JS = /^(typescript|react|next\.?js|angular|vue|node|nestjs|express|socket\.io|vite)/i;
const SEARCH_KEYS = ['title', 'short', 'tagline', 'summary', 'highlights', 'brief', 'story', 'layers', 'tags'];
const skillByName = new Map(SKILLS.map((s) => [s.name, s]));
const fold = (s) => s.toLowerCase().normalize('NFC').replace(/[\s.,:;!?'"“”()\-–/]+/g, '');
const strings = (v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
const searchIndex = new Map(
  projects.map((p) => {
    const raw = SEARCH_KEYS.flatMap((k) => [...strings(p[k]), ...strings(TH.places?.[p.id]?.[k])]).join('\n');
    return [p.id, { raw, folded: fold(raw), js: stackOf(p).some((x) => MEANS_JS.test(x)) }];
  }),
);
const skillOf = new Map(SKILLS.map((s) => [s, new Set(evidence(s, projects, site).ids)]));
const hasSkill = (p, s) => skillOf.get(s)?.has(p.id) || s.find.test(searchIndex.get(p.id).raw) || (s.name === 'JavaScript' && searchIndex.get(p.id).js);
const hasRole = (p, r) =>
  r.role === 'fullstack'
    ? ['frontend', 'backend'].every((x) => hasRole(p, ROLE_WORDS.find((w) => w.role === x)))
    : r.skills.some((n) => skillByName.has(n) && hasSkill(p, skillByName.get(n)));

// "backend nodejs postgres" → three things every card must have. Job titles first, then skills (by the same
// patterns the JD matcher uses), then whatever words are left, matched against the card's own text.
const wordRe = (w, flags = '') => new RegExp(`(?<![a-z])${w.replace(/[-]/g, '\\-')}(?![a-z])`, flags);
const blank = (s, i, len) => s.slice(0, i) + ' '.repeat(len) + s.slice(i + len);

function parseQuery(q) {
  // a skill from the Skills list, typed or pressed, finds exactly the projects counted on its button
  const exact = skillUse().get(q.trim().toLowerCase());
  if (exact) return [(p) => exact.has(p.id)];
  let rest = ` ${q.toLowerCase()} `;
  const need = [];
  for (const r of ROLE_WORDS) {
    for (const w of r.words) {
      const latin = /^[a-z]/.test(w);
      const at = latin ? rest.search(wordRe(w)) : rest.indexOf(w);
      if (at < 0) continue;
      // any spelling of the title counts in the card's text, so "front-end" and "frontend" find the same cards
      const inText = (p) => r.words.some((x) => (/^[a-z]/.test(x) ? wordRe(x, 'i').test(searchIndex.get(p.id).raw) : searchIndex.get(p.id).folded.includes(fold(x))));
      need.push((p) => hasRole(p, r) || inText(p));
      rest = blank(rest, at, w.length);
      break;
    }
  }
  // Skills, longest match first, so "next.js" is Next.js and not JavaScript, and "node.js" is Node.js.
  // "go" typed in lower case still means the language, which the JD pattern only takes capitalised.
  const cased = rest.replace(/(?<![a-z])go(?![a-z])/g, 'Go');
  const hits = SKILLS.map((s) => {
    const m = s.find.exec(cased);
    const at = m ? m.index + m[0].search(/\S/) : -1;
    return m && { s, at, len: m[0].trim().length };
  })
    .filter(Boolean)
    .sort((a, b) => b.len - a.len);
  const taken = [];
  for (const h of hits) {
    if (taken.some((x) => h.at < x.at + x.len && x.at < h.at + h.len)) continue;
    taken.push(h);
    need.push((p) => hasSkill(p, h.s));
  }
  for (const h of taken) rest = blank(rest, h.at, h.len);
  for (const w of rest.split(/[\s,]+/).map(fold).filter(Boolean)) need.push((p) => searchIndex.get(p.id).folded.includes(w));
  return need;
}

let moreQuery = ''; // kept across a language switch, which redraws the page
let earlierOpen = false; // whether "Earlier work" is open, also kept across a language switch
let earlierBySearch = false; // opened by a search rather than by hand, so it closes again when the search is cleared

function searchMore() {
  const input = $('#more-q');
  if (!input) return;
  moreQuery = input.value;
  const typed = moreQuery.trim();
  const need = typed ? parseQuery(typed) : [];
  const fits = (p) => need.every((f) => f(p));
  if (typed && !$('#more-cards')?.classList.contains('is-open')) openCards();
  let n = 0;
  for (const p of others) {
    const li = document.getElementById(p.id);
    const ok = fits(p);
    if (li) li.hidden = !ok;
    if (ok) n += 1;
  }
  // a match among the university projects opens "Earlier work"; with none there, the fold steps aside
  const box = $('#earlier');
  if (box) {
    const inside = earlier.some(fits);
    box.hidden = Boolean(typed) && !inside;
    if (typed && inside && !box.open) {
      box.open = earlierOpen = earlierBySearch = true;
    } else if (!typed && earlierBySearch) {
      box.open = earlierOpen = earlierBySearch = false;
    }
  }
  $('.more-clear').hidden = !typed;
  $('.more-count').textContent = typed ? (n ? t('home.more.count', { n, total: others.length }) : t('home.more.none', { q: typed })) : '';
  // HR who search "React" should also hear about the featured projects above that use it
  const also = typed ? featured.filter(fits) : [];
  $('.more-also').replaceChildren(...(also.length ? [t('home.more.also'), ' ', ...also.flatMap((p, i) => [i ? ', ' : '', el('a', { href: `#${p.id}`, text: title(p) })])] : []));
}

function moreSearchBox() {
  let counted = false;
  return el(
    'div',
    { class: 'more-search', role: 'search' },
    el('label', { class: 'sr-only', for: 'more-q', text: t('home.more.search') }),
    el('img', { class: 'more-search-ic', src: 'assets/icons/search.svg', alt: '', width: 20, height: 20 }),
    el('input', {
      id: 'more-q',
      type: 'search',
      value: moreQuery,
      placeholder: t('home.more.placeholder'),
      autocomplete: 'off',
      enterkeyhint: 'search',
      oninput: () => {
        searchMore();
        if (!counted) (counted = true), track('more/search'); // only that the box was used, never what was typed
      },
      onkeydown: (e) => {
        if (e.key === 'Escape' && e.currentTarget.value) {
          e.currentTarget.value = '';
          searchMore();
        }
      },
    }),
    el('button', {
      class: 'more-clear',
      type: 'button',
      hidden: true,
      'aria-label': t('home.more.clear'),
      text: '×',
      onclick: () => {
        $('#more-q').value = '';
        searchMore();
        $('#more-q').focus();
      },
    }),
  );
}

function work() {
  return section(
    'work',
    t('home.work.title'),
    t('home.work.sub'),
    el('div', { class: 'features' }, featured.map(feature)),
    townBlock(),
    others.length ? el('h3', { class: 'sub-head reveal', id: 'more-title', tabindex: '-1', text: t('home.more.title') }) : null,
    others.length ? moreSearchBox() : null,
    others.length ? el('p', { class: 'more-count', role: 'status' }) : null,
    others.length ? el('p', { class: 'more-also' }) : null,
    // On a phone the other projects wait behind one button, so the page reaches Experience in a few swipes.
    // The button is hidden on wider screens, where the cards are always shown.
    others.length ? el('button', { class: 'btn btn-line more-toggle', type: 'button', 'aria-controls': 'more-cards', 'aria-expanded': 'false', text: t('home.more.show', { n: others.length }), onclick: openCards }) : null,
    others.length
      ? el(
          'div',
          { class: 'more-list', id: 'more-cards' },
          recent.length ? el('ul', { class: 'cards' }, recent.map(card)) : null,
          earlier.length
            ? el(
                'details',
                {
                  class: 'earlier',
                  id: 'earlier',
                  open: earlierOpen,
                  ontoggle: (e) => {
                    earlierOpen = e.currentTarget.open;
                    if (!earlierOpen) earlierBySearch = false;
                  },
                },
                el('summary', {}, el('span', { class: 'earlier-title', text: t('home.more.earlier', { n: earlier.length }) }), el('span', { class: 'earlier-sub', text: t('home.more.earlierSub') })),
                el('ul', { class: 'cards' }, earlier.map(card)),
              )
            : null,
        )
      : null,
  );
}

// ---------- the 3D town, right after the featured work ----------
// A heading, one line, a preview and the way in. The preview is a short clip when assets/town/preview.webm is in
// place (its poster when the visitor asks for less motion), else the poster alone, else nothing at all.
const PREVIEW = { video: null /* add 'assets/town/preview.webm' once it exists */, poster: 'assets/town/preview-poster.webp' };

function townBlock() {
  const media = el('a', { class: 'town-media', href: 'town.html', tabindex: '-1', 'aria-hidden': 'true', hidden: true, onclick: () => track('town/enter-preview') });
  const block = el(
    'section',
    { class: 'town-block reveal', 'aria-labelledby': 'town-block-title' },
    el(
      'div',
      { class: 'town-block-text' },
      el('h3', { id: 'town-block-title', text: t('home.townBlock.title') }),
      el('p', { text: t('home.townBlock.body') }),
      el('a', { class: 'link', href: 'town.html', onclick: () => track('town/enter-block'), text: `${t('home.townBlock.open')} →` }),
    ),
    media,
  );
  Promise.all([PREVIEW.video ? exists(PREVIEW.video) : false, exists(PREVIEW.poster)]).then(([hasVideo, hasPoster]) => {
    if (!media.isConnected) return;
    const poster = () => el('img', { src: PREVIEW.poster, alt: t('home.townBlock.alt'), loading: 'lazy', decoding: 'async', width: 1280, height: 720 });
    let node = null;
    if (hasVideo && !reduced.matches) {
      node = el('video', { src: PREVIEW.video, poster: hasPoster ? PREVIEW.poster : null, muted: true, loop: true, playsinline: true, autoplay: true, preload: 'none', 'aria-label': t('home.townBlock.alt') });
      node.muted = true;
      node.addEventListener('error', () => {
        clipWatch.unobserve(node);
        if (hasPoster) node.replaceWith(poster());
        else (media.hidden = true), block.classList.remove('has-media');
      }, { once: true });
      clipWatch.observe(node);
    } else if (hasPoster) node = poster();
    if (!node) return;
    media.replaceChildren(node);
    media.hidden = false;
    block.classList.add('has-media');
  });
  return block;
}

function openCards() {
  $('#more-cards')?.classList.add('is-open');
  $('.more-toggle')?.remove();
  track('more/open');
}

// ---------- experience and education ----------
// The company's or school's own logo (`logo` in data/town.js), next to its name. Decorative: the name is written beside it.
const logo = (p, cls) => p?.logo && el('img', { class: cls, src: p.logo, width: 160, height: 160, alt: '', loading: 'lazy' });

function entry(p, extra) {
  return el(
    'article',
    { class: 'entry reveal', id: p.id },
    el('p', { class: 'entry-when' }, logo(p, 'entry-logo'), el('span', { text: tp(p, 'period') }), tp(p, 'workMode') && el('span', { class: 'muted', text: tp(p, 'workMode') })),
    el(
      'div',
      { class: 'entry-body' },
      el('h3', { text: p.kind === 'work' ? `${tp(p, 'tagline')}, ${title(p)}` : tp(p, 'tagline') }),
      p.kind === 'work' && el('p', { class: 'summary', text: tp(p, 'summary') }),
      el('ul', { class: 'bullets' }, (tp(p, 'highlights') ?? []).map((h) => el('li', { text: h }))),
      extra,
    ),
  );
}

function experience() {
  const edu = ts(site, 'education');
  return section(
    'experience',
    t('home.exp.title'),
    null,
    el(
      'div',
      { class: 'entries' },
      jobs.map((p) => entry(p, chips(stackOf(p)))),
      schools.map((p) => {
        const doc = media(p).find(isPdf);
        return entry(p, [el('p', { class: 'muted', text: edu?.school }), doc && el('div', { class: 'links' }, el('a', { class: 'link', href: doc.src, ...out, text: t('home.exp.transcript'), onclick: () => track('link/transcript') }))]);
      }),
    ),
  );
}

// Every skill shown has a project behind it: a skill counts for a project when the project's stack names it
// ("Tailwind CSS 4" counts for Tailwind CSS, "Docker Compose" for Docker). A skill no project names stays in
// data/town.js but is not shown, and comes back on its own once a project lists it.
const sameTool = (x, item) => {
  const a = toolName(x).toLowerCase();
  const b = item.toLowerCase();
  return a === b || a.startsWith(`${b} `);
};
const tiers = () => (site.about.skillTiers ?? site.about.skills).map((g) => ({ label: g.label, items: g.items.map((x) => ({ name: x, ids: projects.filter((p) => stackOf(p).some((s) => sameTool(s, x))).map((p) => p.id) })).filter((s) => s.ids.length) }));
let skillMap = null;
// "go" → the ids of the projects that use Go, for every skill on show
function skillUse() {
  skillMap ??= new Map(tiers().flatMap((g) => g.items.map((s) => [s.name.toLowerCase(), new Set(s.ids)])));
  return skillMap;
}

// A skill pressed in the Skills list: the project search below Selected work, filled in with that skill.
function filterBySkill(name) {
  const input = $('#more-q');
  track('skills/filter');
  if (!input) return $('#work')?.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' });
  input.value = name;
  searchMore();
  const head = $('#more-title');
  head.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
  head.focus({ preventScroll: true }); // the count under the search box is a live region, so it is read out
}

function skills() {
  return section(
    'skills',
    t('home.skills.title'),
    t('home.skills.sub'),
    el(
      'dl',
      { class: 'skills' },
      tiers()
        .filter((g) => g.items.length)
        .map((g) =>
          el(
            'div',
            { class: 'skill-row reveal' },
            el('dt', { text: skillLabel(g.label) }),
            el(
              'dd',
              {},
              el(
                'ul',
                { class: 'chips' },
                g.items.map((s) =>
                  el(
                    'li',
                    {},
                    el(
                      'button',
                      {
                        class: 'chip chip-btn',
                        type: 'button',
                        'aria-label': s.ids.length > 1 ? t('home.skills.filter', { skill: s.name, n: s.ids.length }) : t('home.skills.filter1', { skill: s.name }),
                        onclick: () => filterBySkill(s.name),
                      },
                      chipFace(s.name),
                      el('span', { class: 'chip-n', 'aria-hidden': 'true', text: s.ids.length }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
    ),
  );
}

// ---------- contact, and the way into the 3D town ----------
function contact() {
  return el(
    'section',
    { class: 'contact', id: 'contact', 'aria-labelledby': 'contact-title' },
    el(
      'div',
      { class: 'wrap' },
      el(
        'div',
        { class: 'contact-grid' },
        el(
          'div',
          { class: 'contact-main' },
          el('h2', { id: 'contact-title', text: t('home.contact.title') }),
          el('p', { class: 'band-sub', text: t('home.contact.body') }),
          site.email && el('a', { class: 'email', href: `mailto:${site.email}`, text: site.email, onclick: () => track('contact/email') }),
          reachButtons({ copy: true }),
        ),
        el(
          'a',
          { class: 'town', href: 'town.html', onclick: () => track('town/enter') },
          el('span', { class: 'town-title', text: t('home.town.title') }),
          el('span', { class: 'town-body', text: t('home.town.body') }),
          el('span', { class: 'town-go', text: `${t('home.town.button')} →` }),
        ),
      ),
    ),
  );
}

function footer() {
  $('.foot-inner').replaceChildren(
    el('p', { text: `© ${new Date().getFullYear()} ${site.name} (${site.nickname}). ${t('home.footer')}` }),
  );
}

// ---------- screenshot viewer ----------
let view = null; // { p, i }

function openViewer(p, i) {
  const dlg = $('#viewer');
  view = { p, i: Math.max(0, i) };
  renderViewer();
  if (!dlg.open) dlg.showModal();
  track(`shots/${p.id}`);
}

function renderViewer() {
  const { p, i } = view;
  const items = viewable(p);
  const m = items[i];
  const label = m.caption ? (typeof m.caption === 'string' ? m.caption : m.caption[getLang()] ?? m.caption.en) : isVideo(m) ? t('img.video') : t('img.shot', { n: i + 1 });
  $('.viewer-title').textContent = title(p);
  $('.viewer-count').textContent = items.length > 1 ? `${i + 1} / ${items.length}` : '';
  $('#viewer').setAttribute('aria-label', t('home.viewer', { title: title(p) }));
  const node = isVideo(m)
    ? el('video', { src: m.src, controls: true, autoplay: true, playsinline: true, preload: 'metadata', poster: m.poster ?? cover(p)?.src, 'aria-label': label })
    : el('img', { src: m.src, alt: altOf(p, m), decoding: 'async', onclick: (e) => e.currentTarget.parentElement.classList.toggle('is-zoomed') });
  $('.viewer-stage').classList.remove('is-zoomed');
  $('.viewer-stage').replaceChildren(node);
  for (const b of $$('.viewer-prev, .viewer-next')) b.hidden = items.length < 2;
}

function stepViewer(d) {
  const n = viewable(view.p).length;
  view.i = (view.i + d + n) % n;
  renderViewer();
}

function wireViewer() {
  const dlg = $('#viewer');
  $('.viewer-close').addEventListener('click', () => dlg.close());
  $('.viewer-prev').addEventListener('click', () => stepViewer(-1));
  $('.viewer-next').addEventListener('click', () => stepViewer(1));
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close()); // a click on the backdrop
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') stepViewer(-1);
    if (e.key === 'ArrowRight') stepViewer(1);
  });
  dlg.addEventListener('close', () => $('.viewer-stage').replaceChildren()); // stops a playing video
}

// ---------- language and boot ----------
const pillWatch = new IntersectionObserver(([e]) => $('.pill').classList.toggle('is-on', !e.isIntersecting));

// The menu underlines the section being read: the one crossing a line a little above the middle of the screen.
const inView = new Set();
const spyWatch = new IntersectionObserver(
  (entries) => {
    for (const e of entries) e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id);
    const links = $$('.pill-link');
    const current = links.map((a) => a.hash.slice(1)).filter((id) => inView.has(id)).pop();
    for (const a of links) {
      const on = a.hash === `#${current}`;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
);

// Headings and cards rise 14px and fade in once, as they come into view. The hidden starting state exists only
// under html.js-reveal, which only this script sets, so without JavaScript (or with less motion) all of it shows.
const revealWatch = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-revealed');
      revealWatch.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -40px 0px' },
);
let renders = 0;
function reveal() {
  revealWatch.disconnect();
  renders += 1;
  if (reduced.matches) return document.documentElement.classList.remove('js-reveal');
  document.documentElement.classList.add('js-reveal');
  for (const node of $$('.reveal')) {
    // after a language switch, what is already on screen or above it stays put
    if (renders > 1 && node.getBoundingClientRect().top < innerHeight) node.classList.add('is-revealed');
    else revealWatch.observe(node);
  }
}

function render() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t('home.pageTitle', { name: site.name, nick: site.nickname });
  for (const node of $$('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  for (const node of $$('[data-i18n-aria]')) node.setAttribute('aria-label', t(node.dataset.i18nAria));
  $('.pill-cv').replaceChildren(resumeButton('btn btn-solid btn-sm'));
  $('#main').replaceChildren(...[hero(), fit(), work(), experience(), skills(), contact()].filter(Boolean));
  if (moreQuery.trim()) searchMore(); // a language switch keeps what was typed in the project search
  footer();
  reveal();
  inView.clear();
  spyWatch.disconnect();
  for (const id of ['work', 'experience', 'skills', 'contact']) if (document.getElementById(id)) spyWatch.observe(document.getElementById(id));
  // the pill menu floats in once the top of the first screen has scrolled away (watch the new one after each render)
  pillWatch.disconnect();
  pillWatch.observe($('.hero')); // the pill comes in only once the whole first screen is gone, so it never covers its buttons
  if ($('#viewer').open) renderViewer();
}

function setLang(next, { remember = true } = {}) {
  setLangValue(next);
  if (remember) {
    storage.set('lang', getLang()); // shared with the 3D town, so it opens in the same language
    const url = new URL(location.href);
    url.searchParams.set('lang', getLang());
    history.replaceState(null, '', url);
  }
  render();
}

// Content is drawn after the browser has looked for #kawaiibake, so jump there by hand.
function goToHash() {
  const id = params.get('view') === 'list' ? 'work' : decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (!target) return;
  if (target.closest('#more-cards')) openCards(); // a link to one of the folded projects opens them first
  const fold = target.closest('details.earlier');
  if (fold) fold.open = earlierOpen = true;
  target.scrollIntoView();
  if (target.matches('article, li')) target.classList.add('is-target');
}

function boot() {
  // English first; Thai only when asked for (?lang=th) or chosen before with the TH button
  setLang(params.get('lang') ?? storage.get('lang') ?? 'en', { remember: false });
  wireViewer();
  goToHash();
  initAnalytics({ code: site.analytics?.goatcounter, company, from: params.get('from') });

  // the CV buttons print the page until a PDF is in place (see `resume` in data/town.js)
  if (site.resume) {
    fetch(site.resume, { method: 'HEAD' })
      .then((r) => {
        if (!r.ok) return;
        resumeOk = true;
        for (const b of $$('[data-resume]')) b.replaceWith(resumeButton(b.className));
      })
      .catch(() => {});
  }
}

boot();
