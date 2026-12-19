// The CV (cv.html): one A4 page in English, built from data/town.js like the rest of the site.
// assets/Rinrada-Laiad-Resume.pdf is this page printed by tools/make-cv.mjs.
// Links are words (a name, "Live demo"), never a printed address: they stay clickable in the PDF.

import { site, places } from '../data/town.js';

const $ = (sel, root = document) => root.querySelector(sel);
const byId = new Map(places.filter((p) => !p.hidden).map((p) => [p.id, p]));
const jobs = places.filter((p) => p.kind === 'work' && !p.hidden);
const schools = places.filter((p) => p.kind === 'education' && !p.hidden);
const cv = site.cv ?? {};

function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false || kid === '') continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

// small one-colour marks for the contact line (the LinkedIn and GitHub ones are their own logos)
const ICONS = {
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.25L2 6.4V6a1 1 0 0 1 1-1zm-1 3.75 10 6.25 10-6.25V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  github: '<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.7 3.9 5.9 3.9 9.5s-1.3 6.8-3.9 9.5c-2.6-2.7-3.9-5.9-3.9-9.5s1.3-6.8 3.9-9.5z"/></svg>',
};

function icon(name) {
  const span = el('span', { class: 'cv-icon', 'aria-hidden': 'true' });
  span.innerHTML = ICONS[name]; // constant markup above, never data
  return span;
}

const link = (href, text, cls) => el('a', { href, class: cls }, text);
const section = (heading, ...content) => el('section', { class: 'cv-section' }, el('h2', { text: heading }), ...content);
const bullets = (items) => (items?.length ? el('ul', { class: 'cv-bullets' }, items.map((x) => el('li', {}, x))) : null);
const stackOf = (p) => [...new Set((p.layers ?? []).flatMap((l) => l.items))].filter((x) => !/demo|simulated|recorded|localStorage|BroadcastChannel|Vercel|static export/i.test(x))
    .map((x) => x.replace(/\s*\(.*\)$/, ''));

// Two lines, each with a right-hand side: bold title | date, then italic subtitle | place.
function entry({ title, date, sub, place, body }) {
  return el(
    'article',
    { class: 'cv-item' },
    el('div', { class: 'cv-line' }, el('h3', {}, title), date && el('span', { class: 'cv-side' }, date)),
    (sub || place) && el('div', { class: 'cv-line' }, el('p', { class: 'cv-sub' }, sub), place && el('span', { class: 'cv-side' }, place)),
    body,
  );
}

function render() {
  const name = site.fullName ?? site.name;
  document.title = `CV | ${name}`;
  if (!site.resume) $('#pdf').hidden = true;
  const ghUser = site.github.replace(/\/$/, '').split('/').pop();

  const contact = [
    cv.phone && [icon('phone'), link(`tel:${cv.phone.replace(/[^\d+]/g, '')}`, cv.phone)],
    site.email && [icon('mail'), link(`mailto:${site.email}`, site.email)],
    site.linkedin && [icon('linkedin'), link(site.linkedin, name, 'u')],
    [icon('github'), link(site.github, ghUser, 'u')],
    site.url && [icon('web'), link(site.url, 'Portfolio', 'u')],
  ].filter(Boolean);

  const projects = (site.cvProjects ?? []).map((id) => byId.get(id)).filter(Boolean);

  $('#cv').replaceChildren(
    el('header', { class: 'cv-head' }, el('h1', { text: name }), el('p', { class: 'cv-role', text: site.role }), el('ul', { class: 'cv-contact' }, contact.map((c) => el('li', {}, c)))),

    section(
      'Education',
      schools.map((p) =>
        entry({
          title: cv.school ?? p.title,
          date: p.period,
          sub: cv.degree ?? p.tagline,
          place: p.location,
          body: bullets((p.highlights ?? []).slice(1).map((h) => h.replace(/^Special problem project:\s*/, 'Senior project: '))),
        }),
      ),
    ),

    section(
      'Professional Experience',
      jobs.map((p) =>
        entry({
          title: p.title,
          date: p.period,
          sub: `${p.tagline}${p.cvStack?.length ? ` (${p.cvStack.join(', ')})` : ''}`,
          place: p.location,
          body: bullets(p.highlights),
        }),
      ),
    ),

    projects.length
      ? section(
          'Projects',
          projects.map((p) => {
            const links = [p.links?.live && link(p.links.live, p.links.staging ? 'Staging site' : 'Live demo', 'u'), p.links?.repo && link(p.links.repo, 'Source', 'u')].filter(Boolean);
            return entry({
              title: p.links?.live || p.links?.repo ? link(p.links.live || p.links.repo, p.title) : p.title,
              date: links.length ? links.flatMap((a, i) => (i ? [el('span', { class: 'cv-sep', text: '|' }), a] : [a])) : null,
              sub: stackOf(p).slice(0, 5).join(', '),
              body: el('p', { class: 'cv-text', text: p.cv ?? p.tagline }),
            });
          }),
        )
      : null,

    section(
      'Skills',
      el('h3', { class: 'cv-group', text: 'Technical:' }),
      bullets((cv.technical ?? site.about.skills).map((g) => [el('b', { text: `${g.label}:` }), ` ${g.items.join(', ')}`])),
      cv.soft?.length && el('p', { class: 'cv-plain' }, el('b', { text: 'Soft Skills:' }), ` ${cv.soft.join(', ')}`),
      cv.languages?.length && el('p', { class: 'cv-plain' }, el('b', { text: 'Languages:' }), ` ${cv.languages.join(', ')}`),
    ),
  );
}

render();
$('#print').addEventListener('click', () => window.print());
// tools/make-cv.mjs waits for this before printing, so the PDF never catches a fallback font
document.fonts.ready.then(() => document.documentElement.setAttribute('data-ready', ''));
