/* eslint-disable */
/**
 * SIB° pages and site shell, built entirely on the SIB° design system (./sib-ds.js).
 * Ported from the Claude Design prototype. Links are written as `#name`; createElement
 * (src/lib/links.ts) turns them into real URLs.
 */
import * as React from 'react';
import SIB_DS from './sib-ds';
import { createElement } from '../lib/links';
import { navigate } from '../lib/links';
import { CONTACT, PREVIEW, SOCIAL } from '../lib/site';
import { REAL_ESSAYS, POLICIES } from '../content/library';
import { CLUSTERS, CLUSTER_OF, TOPICS, T, ESSAY, PEOPLE, P, PUBS, PB, COVERS, KIND, LINKS } from '../content/catalog';
import HomeHero from '../components/hero/HomeHero';
import TopicsAtlas from '../components/topics/TopicsAtlas';
import { STATIC_PAGES } from '../lib/routes';
import { TOPIC_DESCRIPTIONS } from '../content/topic-descriptions';
import ART from '../content/art-manifest.json';
import STATS from '../content/comp-stats-2026.json';
var __exports = {};
(function () {
var h = createElement, S = SIB_DS, F = React.Fragment;
var useState = React.useState, useEffect = React.useEffect, useMemo = React.useMemo, useRef = React.useRef, useLayoutEffect = React.useLayoutEffect;
// LIVE hides editor tools and held pages. Preview deployments set NEXT_PUBLIC_SIB_PREVIEW=true to see them.
var LIVE = !PREVIEW;
var SUBSTACK = SOCIAL.substack;
// Google Forms supplied by the administrator (6 December 2026).
var VOLUNTEER_FORM = 'https://forms.gle/d7m1niVLUZXtDbqJA'; // 2027 volunteer recruitment form (31 December 2026)
var COLLAB_FORM = 'https://forms.gle/Q8HRX4UFcLrWQt3Q7';
var LEADERSHIP_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScvtolfnvHXVd2fCJbmIW5nwN_jpFQ8L4QAsiv2SnSxJKDUWg/viewform';
var EMAIL = CONTACT.general;
// Pages kept out of the public build until their open items are resolved.
var HELD = {};
function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
/* =====================================================================
   SIB × YSP International Youth Essay Competition 2026
   Route: #essay-competition-2026
   Everything configurable lives in COMP. Dates are stored once and every
   date shown on the page is formatted from them in Asia/Singapore time.
   ===================================================================== */
var COMP = {
  slug: 'essay-competition-2026',
  title: 'Across Borders, Unequal Futures',
  subtitle: 'SIB × YSP International Youth Essay Competition 2026',
  seoTitle: 'SIB × YSP International Youth Essay Competition 2026 | Social Issues Bubble',
  metaDescription: 'Explore six international essay prompts on social justice and sustainability. Entries run from 1–31 December 2026; results announced 15 January 2027.',
  tz: 'Asia/Singapore',
  // ISO instants with the Singapore offset. Change these and every date on the page follows.
  dates: { opens: '2026-12-01T00:00:00+08:00', closes: '2026-12-31T23:59:59+08:00', judgingFrom: '2027-01-01T00:00:00+08:00', judgingTo: '2027-01-14T00:00:00+08:00', results: '2027-01-15T00:00:00+08:00' },
  // Links. Empty means "not supplied": the page shows a flagged placeholder, never a link to "#".
  urls: { form: '', rules: '', privacy: '#privacy', results: '' },
  email: CONTACT.competitions,
  formTested: false,        // set true only after an end-to-end test of the Google Form
  formNeedsGoogle: null,    // true if the form uses a file-upload question; null = not yet known
  // Proposed details that must be confirmed before publication.
  confirm: {
    fee: { label: 'Free entry', ok: true },
    ages: { label: 'Ages 16–30 worldwide', ok: true },
    words: { label: '1,000–1,500 words', ok: true },
    eligibility: { label: 'Eligibility and format terms', ok: true },
    rubric: { label: 'Judging rubric and weights', ok: true },
    process: { label: 'Judging process (judging team agreed)', ok: true },
    recognition: { label: 'Recognition and publication arrangements', ok: true },
    faq: { label: 'FAQ answers (proposed terms)', ok: true },
    aiPolicy: { label: 'AI tools policy', ok: true },
    organisers: { label: 'Division of responsibilities between SIB and YSP', ok: true },
    yspLogo: { label: 'Approved YSP logo', ok: true }
  },
  art: {
    hero: { file: 'Notebook pathways across shared futures.png', src: './img/comp-hero-1536.webp', alt: '' },
    p1: { file: 'Caring hands bridge homes across oceans.png', src: './img/comp-p1-1536.webp', alt: 'Editorial collage of a nurse connecting homes and a hospital across an ocean.' },
    p2: { file: 'Battery above mineral strata and community circle.png', src: './img/comp-p2-1536.webp', alt: 'Editorial collage of a battery, mineral layers, a forest and a community discussion.' },
    p3: { file: 'Island to island, carrying home.png', src: './img/comp-p3-1536.webp', alt: 'Editorial collage of a family carrying belongings and a plant between island shores.' },
    p4: { file: 'Shipping container spills waste toward the coast.png', src: './img/comp-p4-1536.webp', alt: 'Editorial collage of discarded clothing and electronics spilling from a shipping container toward a coastal settlement.' },
    p5: { file: 'Hands behind the AI cloud.png', src: './img/comp-p5-1536.webp', alt: 'Editorial collage connecting a worker at a keyboard to a cloud of image tiles.' },
    p6: { file: 'Young delegate at a paper conference doorway.png', src: './img/comp-p6-1536.webp', alt: 'Editorial collage of a young delegate facing a conference doorway across a paper ocean.' },
    footer: { file: 'Hands Passing a Shared Essay.png', src: './img/comp-footer-1997.webp', alt: '' }
  }
};


/* ---------- The entries, in numbers (aggregate figures only; no cross-tabulation) ---------- */
var PROMPT_TONE = { 0: ['transparent', 'var(--text)'], 1: ['#3155FF', '#F4F1EA'], 2: ['#DFFF52', '#111111'], 3: ['#C8B8FF', '#111111'], 4: ['#FF4D42', '#111111'], 5: ['#F4F1EA', '#111111'], 6: ['#111111', '#F4F1EA'] };
function StatBars(p) {
  var max = Math.max.apply(null, p.rows.map(function (r) { return r.pct; }));
  return h('div', { className: 'compstats__panel' },
    h('h3', { className: 'compstats__h' }, p.title),
    p.note && h('p', { className: 'compstats__note' }, p.note),
    h('ol', { className: 'comprubric compstats__bars' }, p.rows.map(function (r) {
      return h('li', { key: r.label },
        h('div', { className: 'comprubric__head' }, h('span', { className: 'compstats__label' }, r.label), h('span', { className: 'comprubric__w' }, r.pct + '%')),
        h('span', { className: 'comprubric__bar', 'aria-hidden': 'true' }, h('span', { style: { width: (r.pct / max * 100) + '%' } })),
        r.sub && h('p', null, r.sub));
    })));
}
function wrapWords(text, max) {
  var words = text.split(' '), lines = [], cur = '';
  words.forEach(function (w) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  if (cur) lines.push(cur);
  return lines;
}
function TopicBubbles() {
  var S0 = 300, pad = 8;
  return h('figure', { className: 'compbubbles' },
    h('svg', { viewBox: (-S0 - pad) + ' ' + (-S0 - pad) + ' ' + (2 * S0 + 2 * pad) + ' ' + (2 * S0 + 2 * pad), role: 'img', 'aria-labelledby': 'compbubbles-t' },
      h('title', { id: 'compbubbles-t' }, 'Bubble map of essay topics. ' + STATS.topics.map(function (t) { return t.label + ': ' + t.pct + '%'; }).join('; ') + '.'),
      STATS.topics.map(function (t, i) {
        var cx = t.x * S0, cy = -t.y * S0, r = t.r * S0 - 3, tone = PROMPT_TONE[t.prompt];
        var big = r > 60, lines = big ? wrapWords(t.label, r > 90 ? 16 : 13) : [];
        var fs = r > 90 ? 15 : 12.5, lh = fs * 1.15, top = cy - (lines.length * lh) / 2 + 10;
        return h('g', { key: t.k, className: 'compbubbles__b' },
          h('circle', { cx: cx + 5, cy: cy + 5, r: r, fill: '#111111' }),
          h('circle', { cx: cx, cy: cy, r: r, fill: tone[0] === 'transparent' ? 'var(--bg)' : tone[0], stroke: '#111111', strokeWidth: 3, strokeDasharray: t.prompt ? null : '6 6' }),
          h('text', { x: cx, y: big ? top - 14 : cy + 8, textAnchor: 'middle', className: 'compbubbles__n', fill: tone[0] === 'transparent' ? 'currentColor' : tone[1] }, t.pct + '%'),
          lines.map(function (l, j) { return h('text', { key: j, x: cx, y: top + 8 + j * lh, textAnchor: 'middle', className: 'compbubbles__l', style: { fontSize: fs + 'px' }, fill: tone[0] === 'transparent' ? 'currentColor' : tone[1] }, l); }));
      })),
    h('figcaption', null,
      h('ul', { className: 'compbubbles__key' }, STATS.topics.map(function (t) {
        var tone = PROMPT_TONE[t.prompt];
        return h('li', { key: t.k }, h('span', { className: 'compbubbles__dot', style: { background: tone[0] === 'transparent' ? 'transparent' : tone[0], borderStyle: t.prompt ? 'solid' : 'dashed' } }),
          h('span', null, h('strong', null, t.label), ' · ' + t.pct + '% of essays' + (t.prompt ? ' · Prompt ' + String(t.prompt).padStart(2, '0') : '')));
      })),
      h('p', { className: 'compstats__note' }, 'Each essay is coded to one main topic by our editors. Bubble size shows the share of essays that took it on; colour shows the prompt it relates to.')));
}
function CompStats() {
  var big = [[String(STATS.countries), 'Countries'], [String(STATS.continents), 'Continents'], [STATS.roles.pct + '%', 'Want to stay involved with SIB° or YSP']];
  return h('div', { className: 'compstats' },
    h('div', { className: 'impactgrid compstats__big' }, big.map(function (b) { return h('div', { key: b[1], className: 'impact' }, h('p', { className: 'impact__v' }, b[0]), h('p', { className: 'sib-meta' }, b[1])); })),
    h('h3', { className: 'compstats__h compstats__h--lead' }, 'What they chose to write about'),
    h(TopicBubbles),
    h('div', { className: 'compstats__grid' },
      h(StatBars, { title: 'Prompts chosen', rows: STATS.prompts.map(function (p) { return { label: String(p.n).padStart(2, '0') + ' · ' + p.label, pct: p.pct }; }) }),
      h(StatBars, { title: 'Where entrants live', note: 'Smaller countries are grouped together.', rows: STATS.countriesTable.map(function (r) { return { label: r.label, pct: r.pct }; }) }),
      h(StatBars, { title: 'What entrants study or do', rows: STATS.fields.map(function (f) { return { label: f.label, pct: f.pct }; }) }),
      h(StatBars, { title: 'How they heard about it', note: 'Entrants could choose more than one.', rows: STATS.heard.map(function (f) { return { label: f.label, pct: f.pct }; }) }),
      h(StatBars, { title: 'Declared use of AI tools', note: 'As stated by entrants under the competition’s AI policy.', rows: STATS.ai.map(function (f) { return { label: f.label, pct: f.pct }; }) })),
    h('p', { className: 'sib-meta compstats__asof' }, 'All responses in the entry forms as of ' + STATS.asOf + ', including submissions still under eligibility review. Percentages are rounded. Shown as totals only, never combined, so no entrant can be identified.'));
}
/* ---------- dates, formatted once from COMP.dates in Singapore time ---------- */
function compFmt(iso, opts) { return new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: COMP.tz }, opts)).format(new Date(iso)); }
var CD = (function () {
  var d = COMP.dates, day = { day: 'numeric', month: 'long', year: 'numeric' };
  var time = compFmt(d.closes, { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s/g, ' ').toLowerCase();
  return {
    opens: compFmt(d.opens, day), opensShort: compFmt(d.opens, { day: 'numeric', month: 'long' }),
    closes: compFmt(d.closes, day), closesTime: time,
    results: compFmt(d.results, day),
    judging: compFmt(d.judgingFrom, { day: 'numeric' }) + '–' + compFmt(d.judgingTo, day)
  };
})();
var COMP_STATES = { before: 'Before opening', open: 'Entry window', closed: 'After deadline', results: 'Results published' };
function compState(now) {
  var t = now.getTime(), d = COMP.dates;
  if (t < Date.parse(d.opens)) return 'before';
  if (t <= Date.parse(d.closes)) return 'open';
  if (t >= Date.parse(d.results) && COMP.urls.results) return 'results';
  return 'closed';
}

/* ---------- editor view ---------- */
var CompEd = React.createContext({ on: false, state: 'before' });
function useCompEd() { return React.useContext(CompEd); }
// Flag: an editor-only marker next to anything unconfirmed or missing. Hidden in public preview.
function Flag(p) {
  var ed = useCompEd();
  if (!ed.on || p.ok) return null;
  return h('span', { className: cx('compflag', p.kind === 'url' && 'compflag--url') }, p.children || '[CONFIRM]');
}
// Missing value placeholder: always visible (the page is not publishable while one exists).
// In the public build a missing value renders nothing, so no unfilled marker reaches visitors.
function Missing(p) { return LIVE ? null : h('span', { className: 'compmissing' }, p.children); }
function unresolved() {
  var out = [];
  Object.keys(COMP.confirm).forEach(function (k) { if (!COMP.confirm[k].ok) out.push({ k: k, label: COMP.confirm[k].label, kind: 'confirm' }); });
  [['form', 'Google Form URL'], ['rules', 'Final competition rules URL'], ['privacy', 'Privacy notice URL']].forEach(function (u) { if (!COMP.urls[u[0]]) out.push({ k: u[0], label: u[1], kind: 'url' }); });
  if (!COMP.email) out.push({ k: 'email', label: 'Verified competition email', kind: 'url' });
  if (COMP.urls.form && !COMP.formTested) out.push({ k: 'formTested', label: 'End-to-end test of the Google Form', kind: 'confirm' });
  if (COMP.formNeedsGoogle === null) out.push({ k: 'formNeedsGoogle', label: 'Whether the form uses a file-upload question', kind: 'confirm' });
  Object.keys(COMP.art).forEach(function (k) { if (!COMP.art[k].src) out.push({ k: 'art-' + k, label: 'Artwork: ' + COMP.art[k].file, kind: 'art' }); });
  return out;
}
var COMP_CHECKLIST = [
  'Confirm age range, entry fee, language, word limit and originality requirements.',
  'Confirm recognition and publication arrangements.',
  'Recruit judges and agree the rubric and review process.',
  'Finalise rules, AI policy, privacy notice and arrangements for entrants under 18.',
  'Confirm applicable international participation restrictions.',
  'Add and test the Google Form URL, accepted formats and submission confirmation.',
  'Add verified contact details and approved organiser logos.',
  'Test opening and closing states in Singapore time.',
  'Check mobile crops, contrast, keyboard navigation and all links.',
  'Keep the page unpublished until all required placeholders are resolved.'
];
function EditorBar(p) {
  var _c = useState(false), open = _c[0], setOpen = _c[1];
  var items = unresolved();
  return h('aside', { className: 'compeditor', 'aria-label': 'Editor tools (not part of the public page)' }, h(Wrap, null,
    h('div', { className: 'compeditor__row' },
      h('p', { className: 'compeditor__status' }, h('span', { className: 'compeditor__badge' }, 'Draft · do not publish'), ' ', items.length + ' item' + (items.length === 1 ? '' : 's') + ' to resolve'),
      h('div', { className: 'compeditor__controls' },
        h('label', { className: 'compeditor__ctl' }, h('input', { type: 'checkbox', checked: p.on, onChange: function (e) { p.setOn(e.target.checked); } }), ' Show editor notes'),
        h('label', { className: 'compeditor__ctl' }, 'Preview state ',
          h('select', { value: p.sim, onChange: function (e) { p.setSim(e.target.value); } },
            h('option', { value: 'auto' }, 'Live now: ' + COMP_STATES[p.live]),
            Object.keys(COMP_STATES).map(function (k) { return h('option', { key: k, value: k }, COMP_STATES[k]); }))),
        h('button', { type: 'button', className: 'compeditor__btn', 'aria-expanded': open, onClick: function () { setOpen(!open); } }, open ? 'Hide checklist' : 'Checklist'))),
    open && h('div', { className: 'compeditor__panel' },
      h('div', null, h('p', { className: 'sib-meta' }, 'Unresolved in the page settings'),
        h('ul', { className: 'compeditor__list' }, items.map(function (it) { return h('li', { key: it.k, className: 'is-' + it.kind }, it.label); }))),
      h('div', null, h('p', { className: 'sib-meta' }, 'Pre-publication checklist'),
        h('ol', { className: 'compeditor__list' }, COMP_CHECKLIST.map(function (t, i) { return h('li', { key: i }, t); })),
        h('p', { className: 'compeditor__note' }, 'Editor tools appear only in this prototype. In production they belong in the CMS or handover notes, never on the public page.')))));
}

/* ---------- shared bits ---------- */
function compScroll(id) {
  return function (e) {
    e.preventDefault();
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    if (el.tabIndex < 0) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
}
function InPageButton(p) {
  return h('a', { href: '#' + p.to, onClick: compScroll(p.to), className: cx('sib-btn', 'sib-btn--' + (p.variant || 'primary'), 'sib-btn--' + (p.size || 'm')) },
    h('span', { className: 'sib-btn__label' }, p.children), h(S.Icon, { name: 'arrow-right', size: 20, className: 'sib-btn__end' }));
}
function Art(p) {
  var a = COMP.art[p.k], ed = useCompEd();
  var sup = p.k === 'hero' && artFor('essay-competition', '16 / 9', '(min-width: 1024px) 50vw, 90vw');
  if (sup) return h('img', { className: cx('compart compart--supplied', p.className), src: sup.src, srcSet: sup.srcSet, sizes: sup.sizes, alt: p.decorative ? '' : sup.alt, loading: p.eager ? 'eager' : 'lazy', fetchpriority: p.eager ? 'high' : undefined, decoding: 'async', style: sup.focus ? { objectPosition: sup.focus } : undefined });
  var alt = p.decorative ? '' : a.alt;
  if (a.src) return h('img', { className: cx('compart', p.className), src: a.src, alt: alt, loading: p.eager ? 'eager' : 'lazy', fetchpriority: p.eager ? 'high' : undefined, decoding: 'async' });
  return h('div', { className: cx('compart compart--slot', p.className), role: alt ? 'img' : undefined, 'aria-label': alt || undefined, 'aria-hidden': alt ? undefined : 'true' },
    h('span', { className: 'compart__file' }, 'Artwork: ' + a.file), ed.on && h('span', { className: 'compflag compflag--art' }, '[ARTWORK FILE REQUIRED]'));
}
// The one submission control. It is a live link only during the entry window, with a tested form URL.
function SubmitButton(p) {
  var ed = useCompEd(), st = ed.state;
  var ready = st === 'open' && COMP.urls.form && COMP.formTested;
  if (ready) return h('a', { className: 'sib-btn sib-btn--primary sib-btn--l', href: COMP.urls.form, target: '_blank', rel: 'noopener', 'data-track': 'comp-submit-click' },
    h('span', { className: 'sib-btn__label' }, 'Submit your essay', h(S.VisuallyHidden, null, ' (opens the Google Form in a new tab)')), h(S.Icon, { name: 'external-link', size: 20, className: 'sib-btn__end' }));
  var label = st === 'before' ? 'Entries open ' + CD.opensShort : st === 'open' ? 'Entries close ' + CD.closesTime + ' tonight' : 'Entries closed';
  return h('span', { className: 'compsubmit' },
    h('button', { type: 'button', className: 'sib-btn sib-btn--primary sib-btn--l', disabled: true }, h('span', { className: 'sib-btn__label' }, label)),
    st === 'open' && !COMP.urls.form && h(Flag, { kind: 'url' }, '[GOOGLE FORM URL REQUIRED]'),
    st === 'open' && COMP.urls.form && !COMP.formTested && h(Flag, { kind: 'url' }, '[TEST THE FORM BEFORE ENABLING]'));
}
function StatusPill() {
  var st = useCompEd().state;
  // 'Results published' only when a results URL exists; until then results day still reads as closed.
  var t = st === 'before' ? 'Entries open ' + CD.opensShort : st === 'open' ? 'Entries open' : st === 'results' && COMP.urls.results ? 'Results published' : 'Entries closed';
  return h('p', { className: cx('compstatus', 'is-' + st) }, h('span', { className: 'compstatus__dot', 'aria-hidden': 'true' }), t);
}
function LinkOrMissing(p) {
  if (COMP.urls[p.url]) return h(S.TextLink, { href: COMP.urls[p.url], external: true }, p.children);
  return h('span', null, h('span', { className: 'complinkoff' }, p.children), ' ', h(Missing, null, p.missing));
}
function CompSection(p) {
  return h('section', { className: cx('sec compsec', p.className), id: p.id, 'aria-labelledby': p.id + '-h' }, h(Wrap, null,
    h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { id: p.id + '-h', number: p.n && h(Scramble, { text: p.n, hidden: true }), title: p.title, emphasis: p.emphasis })),
    p.flag && h('p', { className: 'compsec__flag' }, h(Flag, { ok: COMP.confirm[p.flag].ok }, p.flagText || '[PROPOSED · CONFIRM BEFORE PUBLICATION]')),
    p.children));
}

/* ---------- content ---------- */
var PROMPTS = [
  { n: '01', k: 'p1', title: 'The care-worker migration bargain', q: 'When countries recruit nurses and care workers internationally, who should bear responsibility for the resulting care gaps in their countries of origin?', d: 'Examine a specific migration corridor, recruitment arrangement or policy. Consider workers’ freedom to move alongside the needs of families, communities and health systems.' },
  { n: '02', k: 'p2', title: 'The hidden price of the green transition', q: 'Can the global energy transition be just when critical-mineral extraction proceeds without meaningful Indigenous consent?', d: 'Examine one project or supply chain. Consider who defines consent, how benefits and harms are distributed, and what accountability should involve.' },
  { n: '03', k: 'p3', title: 'Moving without losing home', q: 'How should migration agreements protect the political agency, cultural continuity and rights of Pacific communities facing climate displacement?', d: 'Focus on a particular community or agreement. Consider how mobility can expand choices while protecting the ability to remain, cultural connections and self-determination.' },
  { n: '04', k: 'p4', title: 'After the shipping container', q: 'When used clothing, plastics or electronic waste crosses borders, where should the exporting country’s responsibility end?', d: 'Trace one material or trade route. Distinguish reuse and repair from waste disposal, and consider the livelihoods and environmental burdens involved.' },
  { n: '05', k: 'p5', title: 'The people behind the machine', q: 'What obligations should AI companies have toward outsourced data annotators and content moderators in lower-income countries?', d: 'Examine a defined part of the AI labour supply chain. Consider working conditions, bargaining power, psychological wellbeing and responsibility across subcontracting arrangements.' },
  { n: '06', k: 'p6', title: 'A passport to participation', q: 'How do visa rules, travel costs and funding arrangements shape whose voices influence international climate negotiations?', d: 'Examine a particular negotiation, delegation or participation mechanism. Consider the difference between being present, being heard and having influence.' }
];
var STRONG = [
  ['A focused case', 'Define the people, place, policy or relationship you are examining. Explain why this case matters.'],
  ['Evidence with context', 'Use credible sources and explain what they establish. Distinguish documented findings from interpretation and uncertainty.'],
  ['A serious counterargument', 'Engage with a competing perspective fairly. Show where your argument remains persuasive and where its limits lie.'],
  ['A considered response', 'Explain what should change, who could act and what trade-offs or implementation barriers they would face.']
];
var ELIGIBILITY = [
  'Open to individuals aged 16–30 on ' + CD.opens + '.',
  'Open internationally, subject to applicable legal restrictions.',
  'Entry is free.',
  'One essay per person; individual entries only.',
  'Essays must be written in English.',
  'Length: 1,000–1,500 words, excluding the title, citations and reference list.',
  'Include a reference list and use a consistent citation style.',
  'Submit original work that has not previously been published or entered into another competition.',
  'Remove your name, school and other identifying details from the essay file to support anonymous judging.',
  'Accepted formats: PDF or DOCX.',
  'Organisers, judges and people directly involved in administering the competition may not enter.'
];
var RUBRIC = [
  ['Argument and critical analysis', 30, 'A coherent position, sustained reasoning and meaningful engagement with counterarguments.'],
  ['Evidence and source use', 25, 'Relevant, credible evidence used accurately and with attention to context and limitations.'],
  ['Originality and insight', 20, 'Independent thinking, perceptive connections and a distinctive approach to the chosen case.'],
  ['Practical implications', 15, 'A thoughtful assessment of possible responses, responsibilities and trade-offs.'],
  ['Clarity and structure', 10, 'Readable writing, logical organisation and precise communication.']
];
var RECOGNITION = [
  'First, second and third place.',
  'Up to five honourable mentions.',
  'Digital award certificates for recognised entrants.',
  'Publication opportunities for selected essays on Social Issues Bubble, subject to author agreement and editorial review.',
  'Optional author profiles introducing selected writers and their work.'
];
var STEPS = [
  ['Choose your question', 'Select one prompt and define a specific case.'],
  ['Develop your argument', 'Research carefully, test your assumptions and engage with a competing perspective.'],
  ['Prepare your file', 'Check the word count, references and anonymity requirements.'],
  ['Submit through Google Form', 'Complete your entrant details and upload your essay before the deadline.']
];
function compFaq() {
  var P = function (t) { return h('p', null, t); };
  return [
    { id: 'exp', title: 'Do I need previous essay competition experience?', content: P('No. We welcome first-time entrants. Your essay should demonstrate careful thinking, credible research and a clear argument.') },
    { id: 'own', title: 'Can I write about my own country or community?', content: P('Yes. A locally grounded case can reveal important international relationships. Make the connection to your selected prompt explicit.') },
    { id: 'cmp', title: 'Do I have to compare two countries?', content: P('No. Comparison is optional. A focused single case is welcome.') },
    { id: 'dis', title: 'Can I disagree with the question?', content: P('Yes. You may question its assumptions if you explain your position and support it with evidence.') },
    { id: 'eng', title: 'Does English have to be my first language?', content: P('No. Clear reasoning and communication matter more than elaborate language.') },
    { id: 'co', title: 'Can I submit with a co-author?', content: P('The proposed format accepts individual entries only.') },
    { id: 'wc', title: 'What counts toward the word limit?', content: P('The essay body, including headings and substantive footnotes, counts. The title, source citations and reference list do not. Do not use footnotes to bypass the limit.') },
    { id: 'ai', title: 'Can I use AI tools?', content: h(F, null, P('Proposed policy: basic spelling and grammar assistance is permitted. Your argument, analysis and prose must be your own. Do not submit AI-generated essays, paragraphs, translations or fabricated references. Disclose permitted assistance in the submission form. Any integrity concerns will receive human review; automated detector scores alone will not determine disqualification.'), h('p', null, h(Flag, { ok: COMP.confirm.aiPolicy.ok }, '[CONFIRM FINAL POLICY]'))) },
    { id: 'pub', title: 'Will my essay automatically be published?', content: P('No. Selected authors will be contacted about publication. Submitting an entry does not automatically make the essay public.') },
    { id: 'cr', title: 'Do I keep copyright?', content: P('Yes. Any permission for publication will be agreed separately with selected authors.') },
    { id: 'nl', title: 'Will entering subscribe me to newsletters?', content: P('No. Any SIB or YSP newsletter subscription will be a separate, optional choice.') },
    { id: 'pi', title: 'How will my personal information be used?', content: h('p', null, 'Entrant information will be used to administer the competition as described in the ', h(LinkOrMissing, { url: 'privacy', missing: '[PRIVACY NOTICE URL REQUIRED]' }, 'competition privacy notice'), '.') },
    { id: 'ct', title: 'Who can I contact?', content: h('p', null, 'Please contact ', COMP.email ? h('a', { href: 'mailto:' + COMP.email }, COMP.email) : h(Missing, null, '[VERIFIED COMPETITION EMAIL REQUIRED]'), '.') }
  ];
}

/* ---------- page ---------- */
function Competition() {
  var live = compState(new Date());
  var _o = useState(!LIVE), on = _o[0], setOn = _o[1];
  var _s = useState('auto'), sim = _s[0], setSim = _s[1];
  var state = sim === 'auto' ? live : sim;
  var cf = COMP.confirm;
  var facts = [
    ['Entries open', CD.opens, true], ['Deadline', CD.closes + ', ' + CD.closesTime + ' SGT', true], ['Results', CD.results, true],
    ['Entry', cf.fee.label, cf.fee.ok], ['Who', cf.ages.label, cf.ages.ok], ['Length', cf.words.label, cf.words.ok]
  ];
  return h(CompEd.Provider, { value: { on: on, state: state } },
    h('div', { className: cx('comp', on && 'is-editing') },
      !LIVE && h(EditorBar, { on: on, setOn: setOn, sim: sim, setSim: setSim, live: live }),

      // 1 — Hero
      h('header', { className: 'comphero' }, h(Wrap, null, h('div', { className: 'comphero__grid' },
        h('div', { className: 'comphero__copy' },
          h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, { label: 'Events', href: '#events' }, { label: 'Essay competition 2026' }] }),
          h(StatusPill),
          h('p', { className: 'sib-meta comphero__eyebrow' }, 'Social Issues Bubble × Youth for Sustainable Policy'),
          h('h1', { className: 'comphero__title' }, h(DropText, { lines: [COMP.title] })),
          h('p', { className: 'comphero__sub' }, COMP.subtitle),
          h('div', { className: 'comphero__body' },
            h('p', null, 'The systems that connect our world do not affect everyone equally.'),
            h('p', null, 'From the workers behind artificial intelligence to the communities supplying the green transition, whose experiences remain outside the frame?'),
            h('p', null, 'We invite young writers to examine one international issue closely, challenge familiar assumptions and make a compelling case for change.')),
          h('div', { className: 'comphero__ctas' }, h(InPageButton, { to: 'comp-prompts', size: 'l' }, 'Explore the prompts'), h(InPageButton, { to: 'comp-enter', variant: 'secondary', size: 'l' }, 'Submission details')),
          h('dl', { className: 'compfacts' }, facts.map(function (f) { return h('div', { key: f[0], className: 'compfacts__item' }, h('dt', null, f[0]), h('dd', null, f[1], ' ', h(Flag, { ok: f[2] }))); }))),
        h('div', { className: 'comphero__art' }, h(Art, { k: 'hero', eager: true }))))),

      // 2 — About
      h(CompSection, { id: 'comp-about', n: '01', title: 'Look closer.', emphasis: 'Connect the dots.' },
        h('div', { className: 'compprose' },
          h('p', { className: 'lede' }, 'International debates are often told through governments, institutions and headline numbers. This competition asks you to look at the people, choices and unequal relationships within them.'),
          h('p', null, 'Social Issues Bubble and Youth for Sustainable Policy invite essays exploring how social justice and sustainability intersect across borders.'),
          h('p', null, 'Choose one prompt. Investigate a specific case. Consider who benefits, who bears the costs and what a fairer response could involve.'),
          h('p', null, 'You do not need to cover an entire region or solve a global problem. A focused argument, supported by credible evidence and attentive to local context, can reveal more than a sweeping overview.'))),

      // 3 — Prompts
      h(CompSection, { id: 'comp-prompts', n: '02', title: 'Six questions.', emphasis: 'Your perspective.' },
        h('p', { className: 'compintro' }, 'Choose ', h('strong', null, 'one'), ' of the following prompts. You may focus on one country, community, agreement, project or supply chain. Compare cases where doing so strengthens your argument.'),
        h('ol', { className: 'compprompts' }, PROMPTS.map(function (pr) {
          return h('li', { key: pr.n, className: 'compprompt' },
            h(Art, { k: pr.k, className: 'compprompt__art' }),
            h('div', { className: 'compprompt__body' },
              h('p', { className: 'compprompt__n' }, h('span', null, 'Prompt'), ' ', pr.n),
              h('h3', { className: 'compprompt__title' }, pr.title),
              h('p', { className: 'compprompt__q' }, pr.q),
              h('p', { className: 'compprompt__d' }, pr.d)));
        })),
        h('p', { className: 'compnote' }, 'These questions invite critical examination, not a predetermined answer. You may challenge a prompt’s assumptions if you explain your reasoning and support your position with evidence.')),

      // 4 — Strong essay
      h(CompSection, { id: 'comp-strong', n: '03', title: 'Depth', emphasis: 'over breadth.' },
        h('p', { className: 'compintro' }, 'We are looking for a clear argument that helps readers understand an issue more fully.'),
        h('ol', { className: 'compstrong' }, STRONG.map(function (s, i) { return h('li', { key: i }, h('span', { className: 'compstrong__n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')), h('h3', null, s[0]), h('p', null, s[1])); }))),

      // 5 — Eligibility
      h(CompSection, { id: 'comp-eligibility', n: '04', title: 'Who can', emphasis: 'enter?', flag: 'eligibility', flagText: '[PROPOSED TERMS · ALL REQUIRE CONFIRMATION BEFORE PUBLICATION]' },
        h('div', { className: 'compsplit' },
          h('ul', { className: 'complist' }, ELIGIBILITY.map(function (t, i) { return h('li', { key: i }, t); })),
          h('div', { className: 'compside' },
            h('div', { className: 'compbox' }, h('h3', null, 'Fair participation'), h('p', null, 'We welcome perspectives from different countries and educational backgrounds. Essays will be assessed on the quality of their argument and evidence, rather than nationality, institutional prestige or elaborate vocabulary.')),
            COMP.urls.rules && h('p', { className: 'comprules' }, h(LinkOrMissing, { url: 'rules', missing: '[FINAL RULES URL REQUIRED]' }, 'Read the full competition rules')),
            COMP.urls.rules && h('p', { className: 'compsmall' }, 'This summary is not a substitute for the full rules.')))),

      // 6 — Judging
      h(CompSection, { id: 'comp-judging', n: '05', title: 'How essays will be', emphasis: 'assessed', flag: 'rubric', flagText: '[PROPOSED RUBRIC · CONFIRM BEFORE PUBLICATION]' },
        h('ol', { className: 'comprubric' }, RUBRIC.map(function (r) {
          return h('li', { key: r[0] },
            h('div', { className: 'comprubric__head' }, h('h3', null, r[0]), h('span', { className: 'comprubric__w' }, r[1] + '%')),
            h('span', { className: 'comprubric__bar', 'aria-hidden': 'true' }, h('span', { style: { width: (r[1] / 30 * 100) + '%' } })),
            h('p', null, r[2]));
        })),
        (cf.process.ok || on) && h('div', { className: cx('compbox', !cf.process.ok && 'is-draft') },
          h('h3', null, 'Process'), h('p', null, 'Eligible essays are reviewed anonymously. Shortlisted essays receive two independent assessments, and judges declare relevant conflicts of interest.'),
          !cf.process.ok && h('p', null, h(Flag, null, '[EDITOR ONLY · PUBLISH ONCE THE JUDGING TEAM HAS AGREED TO DELIVER IT. JUDGE PROFILES STAY HIDDEN UNTIL NAMES, BIOGRAPHIES AND CONSENT ARE CONFIRMED]')))),

      // 7 — Recognition
      h(CompSection, { id: 'comp-recognition', n: '06', title: 'Ideas worth', emphasis: 'sharing.', flag: 'recognition', flagText: '[PROPOSED RECOGNITION · CONFIRM BEFORE PUBLICATION]' },
        h('div', { className: 'compsplit' },
          h('ul', { className: 'complist' }, RECOGNITION.map(function (t, i) { return h('li', { key: i }, t); })),
          h('div', { className: 'compside' }, h('p', { className: 'compside__lede' }, 'Selected authors will work with the editorial team to prepare their essays for publication. Authors retain copyright, and publication arrangements will be agreed separately.')))),

      // 8 — How to enter
      h(CompSection, { id: 'comp-enter', n: '07', title: 'From an idea', emphasis: 'to an entry.' },
        h('ol', { className: 'compsteps' }, STEPS.map(function (s, i) { return h('li', { key: i }, h('span', { className: 'compsteps__n' }, 'Step ' + (i + 1)), h('h3', null, s[0]), h('p', null, s[1])); })),
        h('div', { className: 'compsubmitrow' },
          h(SubmitButton),
          h('div', { className: 'compsubmitrow__text' },
            h('p', null, h('strong', null, 'Submission deadline: ' + CD.closes + ', ' + CD.closesTime + ' Singapore time (UTC+8).'), ' Please allow time for upload and connection issues.'),
            COMP.formNeedsGoogle === true && h('p', null, 'A Google account is required to upload your essay.'),
            COMP.formNeedsGoogle === null && h('p', null, h(Flag, null, '[IF THE FORM USES A FILE-UPLOAD QUESTION, SHOW: “A Google account is required to upload your essay.”]')),
            h('p', null, h(Flag, { ok: COMP.formTested }, '[VERIFY THE FORM SETTINGS AND COMPLETE AN END-TO-END TEST BEFORE ENABLING THIS BUTTON]'))))),

      // 9 — Timeline
      h(CompSection, { id: 'comp-timeline', n: '08', title: 'Mark the', emphasis: 'dates.' },
        h('ol', { className: 'comptimeline' }, [
          [CD.opens, 'Entries open.', 'before'],
          [CD.closes + ', ' + CD.closesTime + ' SGT', 'Entries close.', 'open'],
          [CD.judging, 'Eligibility checks, judging and results preparation.', 'closed'],
          [CD.results, 'Results announced on the Social Issues Bubble website.', 'results']
        ].map(function (t, i) {
          var order = ['before', 'open', 'closed', 'results'], cur = order.indexOf(state), me = order.indexOf(t[2]);
          return h('li', { key: i, className: cx('comptimeline__item', me < cur && 'is-past', me === cur && 'is-now') },
            h('span', { className: 'comptimeline__dot', 'aria-hidden': 'true' }), h('p', { className: 'comptimeline__date' }, t[0]), h('p', null, t[1]),
            me === cur && h('span', { className: 'sib-vh' }, ' (current stage)'));
        })),
        state === 'results' && (COMP.urls.results ? h('p', { className: 'compresults' }, h(S.Button, { href: COMP.urls.results, iconEnd: 'arrow-right' }, 'Read the results')) : h('p', { className: 'compresults' }, h(Flag, { kind: 'url' }, '[RESULTS LINK APPEARS HERE ONCE RESULTS ARE PUBLISHED · RESULTS URL REQUIRED]')))),

      // 10 — FAQ
      h(CompSection, { id: 'comp-entries', n: '09', title: 'The entries,', emphasis: 'in numbers.' }, h(CompStats)),

      h(CompSection, { id: 'comp-faq', n: '10', title: 'Frequently asked', emphasis: 'questions', flag: 'faq', flagText: '[ANSWERS REFLECT PROPOSED TERMS · CONFIRM]' },
        h(S.Accordion, { items: compFaq(), level: 3, className: 'compfaq' })),

      // 11 — Organisers
      h(CompSection, { id: 'comp-organisers', n: '11', title: 'Two platforms.', emphasis: 'A shared invitation.', flag: 'organisers', flagText: '[CONFIRM THE FINAL DIVISION OF RESPONSIBILITIES]' },
        h('div', { className: 'comporgs' },
          h('article', { className: 'comporg' },
            h('div', { className: 'comporg__logo' }, h(S.Logo, { height: 40, decorative: true })),
            h('h3', null, 'Social Issues Bubble'),
            h('p', null, 'Social Issues Bubble is a youth-led platform exploring social issues through writing, discussion and storytelling. For this competition, SIB hosts the competition page and leads the editorial preparation of selected essays.')),
          h('article', { className: 'comporg' },
            h('div', { className: 'comporg__logo comporg__logo--missing' }, h('span', { className: 'comporg__name' }, 'Youth for Sustainable Policy'), on && !cf.yspLogo.ok && h(Flag, null, '[APPROVED YSP LOGO REQUIRED · DO NOT RECREATE]')),
            h('h3', null, 'Youth for Sustainable Policy'),
            h('p', null, 'Youth for Sustainable Policy connects young people with sustainability and policy discussions. For this competition, YSP supports outreach through its youth community and networks.')))),

      // 12 — Final call to action
      h('section', { className: 'compfinal', 'aria-labelledby': 'comp-final-h' }, h(Wrap, null, h('div', { className: 'compfinal__grid' },
        h('div', { className: 'compfinal__copy' },
          h('h2', { id: 'comp-final-h', className: 'compfinal__title' }, 'What deserves a closer look?'),
          h('p', { className: 'compfinal__body' }, 'Choose a question. Follow the evidence. Help readers see what they might otherwise miss.'),
          h('div', { className: 'comphero__ctas' }, h(SubmitButton), h(InPageButton, { to: 'comp-prompts', variant: 'secondary', size: 'l' }, 'Review the prompts'))),
        h('div', { className: 'compfinal__art' }, h(Art, { k: 'footer', decorative: true })))))));
}

/* =====================================================================
   SIB Founding Ambassador Programme
   Route: #ambassadors
   Shares the competition page's editor tools (Flag, Missing, CompSection,
   InPageButton) and its editor-bar styling. Everything configurable is in AMB.
   ===================================================================== */
var AMB = {
  seoTitle: 'Founding Ambassador Programme | Social Issues Bubble',
  metaDescription: 'Ambassador applications are open on a rolling basis: a 12-week volunteer role connecting local perspectives and communities with SIB’s journalism and discussions.',
  // Applications state. Once both dates are confirmed, the page follows them in Singapore time.
  // Until then, `status` is the administrator's switch: 'unset' (not announced), 'open' or 'closed'.
  status: 'open',           // set by the administrator: the form is live
  rolling: true,            // 5 December 2026: applications reviewed on a rolling basis, no deadline or fixed cohort dates
  dates: { opens: '', deadline: '', cohortStart: '', cohortEnd: '' },   // founding cohort ran from 1 December 2026; rolling intake since
  urls: { form: 'https://forms.gle/E1z7cxTGtqsuhh4M8', terms: '#ambassador-terms', privacy: '#privacy' },
  contact: CONTACT.careers,   // recruitment address (was the Gmail address verified on 3 November 2026)
  formTested: true,          // live form supplied by the administrator on 2 November 2026
  // Eligibility details: shown publicly only once filled in. Empty = unresolved and hidden.
  eligibility: { age: '16 and above', geography: 'Open internationally. Applicants confirm their country in the form.', language: 'English is the working language. You can run local activities in your own language.' },
  // Resolved 3 November 2026: Programme Terms and Ambassador Handbook (Claude Docs), tracking policy in force,
  // Mei Tong acting coordinator (named in the handbook), no expenses reimbursed, chapter form live.
  confirm: {
    coordinator: { label: 'Programme coordinator appointed (named in the handbook, not on this page)', ok: true },
    handbook: { label: 'Ambassador handbook, orientation and templates ready', ok: true },
    expenses: { label: 'Expense arrangements (the FAQ promises none until confirmed)', ok: true },
    hours: { label: 'Hours-tracking and verification policy (needed before saying hours are certified)', ok: true },
    chapter: { label: 'Separate chapter application process exists', ok: true }
  }
};
var AMB_TZ = 'Asia/Singapore';
function ambFmt(iso) { return iso ? new Intl.DateTimeFormat('en-GB', { timeZone: AMB_TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso)) : ''; }
function ambState(now) {
  var d = AMB.dates;
  var t = now.getTime();
  if (d.opens && d.deadline) return t < Date.parse(d.opens) ? 'soon' : t <= Date.parse(d.deadline) ? 'open' : 'closed';
  if (d.deadline && t > Date.parse(d.deadline)) return 'closed';   // a confirmed deadline always closes applications
  return AMB.status === 'open' ? 'open' : AMB.status === 'closed' ? 'closed' : 'soon';
}
var AMB_STATES = { soon: 'Not yet open', open: 'Applications open', closed: 'Applications closed' };
function ambUnresolved() {
  var out = [];
  if (!AMB.urls.form) out.push(['Ambassador Google Form URL', 'url']);
  if (AMB.urls.form && !AMB.formTested) out.push(['End-to-end test of the Google Form', 'confirm']);
  if (!AMB.urls.terms) out.push(['Programme terms URL', 'url']);
  if (!AMB.urls.privacy) out.push(['Privacy notice URL', 'url']);
  if (!AMB.contact) out.push(['Verified contact address', 'url']);
  if (!AMB.eligibility.age) out.push(['Age eligibility', 'confirm']);
  if (!AMB.eligibility.geography) out.push(['Geographic eligibility', 'confirm']);
  if (!AMB.eligibility.language) out.push(['Working language and available language support', 'confirm']);
  if (!AMB.rolling && !AMB.dates.deadline) out.push(['Application deadline', 'confirm']);
  if (!AMB.rolling && (!AMB.dates.cohortStart || !AMB.dates.cohortEnd)) out.push(['Cohort start and end dates', 'confirm']);
  Object.keys(AMB.confirm).forEach(function (k) { if (!AMB.confirm[k].ok) out.push([AMB.confirm[k].label, 'confirm']); });
  return out;
}

function AmbEditorBar(p) {
  var _c = useState(false), open = _c[0], setOpen = _c[1], items = ambUnresolved();
  return h('aside', { className: 'compeditor', 'aria-label': 'Editor tools (not part of the public page)' }, h(Wrap, null,
    h('div', { className: 'compeditor__row' },
      h('p', { className: 'compeditor__status' }, h('span', { className: 'compeditor__badge' }, 'Draft · do not publish'), ' ', items.length + ' items to resolve'),
      h('div', { className: 'compeditor__controls' },
        h('label', { className: 'compeditor__ctl' }, h('input', { type: 'checkbox', checked: p.on, onChange: function (e) { p.setOn(e.target.checked); } }), ' Show editor notes'),
        h('label', { className: 'compeditor__ctl' }, 'Preview state ',
          h('select', { value: p.sim, onChange: function (e) { p.setSim(e.target.value); } },
            h('option', { value: 'auto' }, 'Live now: ' + AMB_STATES[p.live]),
            Object.keys(AMB_STATES).map(function (k) { return h('option', { key: k, value: k }, AMB_STATES[k]); }))),
        h('button', { type: 'button', className: 'compeditor__btn', 'aria-expanded': open, onClick: function () { setOpen(!open); } }, open ? 'Hide list' : 'To resolve'))),
    open && h('div', { className: 'compeditor__panel' },
      h('div', null, h('p', { className: 'sib-meta' }, 'Unresolved in the page settings'),
        h('ul', { className: 'compeditor__list' }, items.map(function (it, i) { return h('li', { key: i, className: 'is-' + it[1] }, it[0]); }))),
      h('div', null, h('p', { className: 'sib-meta' }, 'Kept off this page on purpose'),
        h('ul', { className: 'compeditor__list' }, ['No applicant database or private dashboard: applications live in the Google Form only.', 'No named coordinators until appointed.', 'No testimonials, impact counters or country counts.', 'No data is received from YSP: YSP members apply through the same form.'].map(function (t, i) { return h('li', { key: i }, t); })),
        h('p', { className: 'compeditor__note' }, 'Editor tools appear only in this prototype. In production they belong in the CMS or handover notes.')))));
}

function AmbApply(p) {
  var ed = useCompEd(), st = ed.state;
  var label = p.label || 'Apply to become an ambassador';
  if (st === 'open' && AMB.urls.form && AMB.formTested)
    return h('a', { className: 'sib-btn sib-btn--primary sib-btn--l', href: AMB.urls.form, target: '_blank', rel: 'noopener', 'data-track': 'amb-apply-click' },
      h('span', { className: 'sib-btn__label' }, label, h(S.VisuallyHidden, null, ' (opens the Google Form in a new tab)')), h(S.Icon, { name: 'external-link', size: 20, className: 'sib-btn__end' }));
  var off = st === 'closed' ? 'Applications closed' : st === 'open' ? 'Application form coming soon' : 'Applications not yet open';
  return h('span', { className: 'compsubmit' },
    h('button', { type: 'button', className: 'sib-btn sib-btn--primary sib-btn--l', disabled: true }, h('span', { className: 'sib-btn__label' }, off)),
    !AMB.urls.form && h(Flag, { kind: 'url' }, '[AMBASSADOR GOOGLE FORM URL REQUIRED]'),
    AMB.urls.form && !AMB.formTested && h(Flag, { kind: 'url' }, '[TEST THE FORM BEFORE ENABLING]'));
}
function AmbStatus() {
  var st = useCompEd().state;
  var dl = st !== 'open' ? '' : AMB.rolling ? ' · rolling basis' : AMB.dates.deadline ? ' · deadline ' + ambFmt(AMB.dates.deadline) : '';
  return h('p', { className: cx('compstatus', st === 'open' ? 'is-open' : 'is-closed') }, h('span', { className: 'compstatus__dot', 'aria-hidden': 'true' }), AMB_STATES[st] + dl);
}
function AmbLink(p) {
  if (p.href) return h(S.TextLink, { href: p.href, external: /^https?:/.test(p.href) }, p.children);
  return h('span', null, h('span', { className: 'complinkoff' }, p.children), ' ', h(Missing, null, p.missing));
}

var AMB_DUTIES = [
  ['Pitch a local story', 'Suggest one issue that deserves attention. Explain what is happening, who is affected, why it matters and where an editor could begin checking the evidence.'],
  ['Make a meaningful connection', 'Introduce relevant SIB work to a community that could benefit from it. This might be a student society, reading group or existing community discussion, with the organiser’s permission.'],
  ['Share a short update', 'Record what you contributed, what you learned and any support you need. Include links or brief evidence where appropriate.']
];
var AMB_SUPPORT = ['An introductory orientation.', 'A concise ambassador handbook.', 'Approved outreach templates and visual assets.', 'Editorial guidance for story pitches.', 'A named programme coordinator.', 'A clear route for questions, concerns and changes in availability.'];
var AMB_EXAMPLES = [
  'Pitch a local accessibility issue supported by public sources.',
  'Share a relevant SIB article with an existing student discussion group.',
  'Gather non-sensitive topic suggestions through a voluntary conversation.',
  'Help identify a potential contributor or expert for editorial consideration.',
  'Suggest language or context improvements that make an article more useful locally.'
];
var AMB_STAGES = [['Application', 'Tell us about your community and what you could contribute.'], ['Review', 'We read every application against the criteria below.'], ['Short task or conversation', 'Only where needed, including as an alternative to a portfolio.'], ['Offer', 'Successful applicants receive an offer and a start date.'], ['Onboarding', 'An introductory orientation and the ambassador handbook.']];
var AMB_CRITERIA = ['Editorial judgement.', 'Reliability and realistic availability.', 'Community understanding.', 'Clear, respectful communication.'];
function ambFaq() {
  var P = function (t) { return h('p', null, t); };
  return [
    { id: 'paid', title: 'Is this a paid role?', content: h(F, null, P('This is an unpaid volunteer role. SIB does not reimburse expenses, and activities are designed to cost you nothing. If something would cost money, your coordinator will help you change the activity.'), h('p', null, h(Flag, { ok: AMB.confirm.expenses.ok }, '[DO NOT MENTION REIMBURSEMENT UNTIL AN EXPENSE POLICY IS CONFIRMED]'))) },
    { id: 'exp', title: 'Do I need previous experience?', content: P('No. You may submit a relevant example or complete a short alternative task.') },
    { id: 'rec', title: 'Do I have to recruit people?', content: P('There are no compulsory recruitment quotas. Outreach should be relevant, respectful and voluntary.') },
    { id: 'pub', title: 'Will my story pitches be published?', content: P('Publication is an editorial decision. Your coordinator can help you develop suitable pitches.') },
    { id: 'ysp', title: 'Can I also be a YSP ambassador?', content: P('You may apply, provided you can meet both commitments. SIB appointment is separate and voluntary.') },
    { id: 'avail', title: 'What if my availability changes?', content: P('Contact your coordinator early to discuss adjusting your contribution or pausing participation.') },
    { id: 'ch', title: 'Can I start a chapter?', content: h('p', null, 'Ambassadors may apply through the ', h('a', HELD['chapters-start'] ? { className: 'sib-link', href: CHP.urls.form, target: '_blank', rel: 'noopener' } : { className: 'sib-link', href: '#chapters-start' }, 'separate chapter process'), '. Appointment as an ambassador does not authorise you to establish or represent a chapter.') }
  ];
}

function Ambassadors() {
  var live = ambState(new Date());
  var _o = useState(!LIVE), on = _o[0], setOn = _o[1];
  var _s = useState('auto'), sim = _s[0], setSim = _s[1];
  var state = sim === 'auto' ? live : sim;
  var el = AMB.eligibility, d = AMB.dates;
  // Eligibility rows: public only when confirmed; editors see the placeholders.
  var details = [
    ['Age', el.age, '[AGE ELIGIBILITY]'], ['Where', el.geography, '[GEOGRAPHIC ELIGIBILITY]'], ['Language', el.language, '[WORKING LANGUAGE AND AVAILABLE LANGUAGE SUPPORT]'],
    AMB.rolling ? ['Applications', 'Open on a rolling basis. We review applications as they arrive.', ''] : ['Apply by', ambFmt(d.deadline), '[APPLICATION DEADLINE]'],
    !AMB.rolling && ['Cohort', d.cohortStart && d.cohortEnd ? ambFmt(d.cohortStart) + ' to ' + ambFmt(d.cohortEnd) : '', '[COHORT START AND END DATES]']
  ].filter(function (r) { return r && (r[1] || on); });
  return h(CompEd.Provider, { value: { on: on, state: state } },
    h('div', { className: cx('comp amb', on && 'is-editing') },
      !LIVE && h(AmbEditorBar, { on: on, setOn: setOn, sim: sim, setSim: setSim, live: live }),

      // 1 — Hero
      h('header', { className: 'comphero' }, h(Wrap, null, h('div', { className: 'comphero__grid' },
        h('div', { className: 'comphero__copy' },
          h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, { label: 'Get involved', href: '#get-involved' }, { label: 'Founding Ambassador Programme' }] }),
          h(AmbStatus),
          h('p', { className: 'sib-meta comphero__eyebrow' }, 'Founding Ambassador Programme'),
          h('h1', { className: 'comphero__title amb__title' }, 'Bring your community into the conversation.'),
          h('div', { className: 'comphero__body' },
            h('p', null, 'Which stories deserve a wider audience? Which conversations could benefit from a different perspective?'),
            h('p', null, 'Join Social Issues Bubble’s ambassadors and help connect local experiences with our journalism, discussions and growing community.')),
          h('div', { className: 'comphero__ctas' }, h(AmbApply), h(InPageButton, { to: 'amb-role', variant: 'secondary', size: 'l' }, 'Explore the role')),
          h('dl', { className: 'compfacts amb__facts' }, [['Applications', 'Open, rolling basis'], ['Role', 'Volunteer, 12 weeks'], ['Time', 'Approximately 2–3 hours a month']].map(function (f) { return h('div', { key: f[0], className: 'compfacts__item' }, h('dt', null, f[0]), h('dd', null, f[1])); }))),
        h('div', { className: 'comphero__art' }, (function () { var a = artFor('ambassadors', '3 / 4', '(min-width: 1024px) 40vw, 90vw'); return a ? h('img', { className: 'compart amb__art amb__art--supplied', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1296, height: 1728, fetchpriority: 'high' }) : h('img', { className: 'compart amb__art', src: '/img/get-involved.webp', alt: '', width: 900, height: 1280, fetchpriority: 'high' }); })()))),
        h('div', { className: 'ambband ambband--hills', 'aria-hidden': 'true' }, h('img', { src: '/img/amb-band-hills.webp', alt: '', width: 2172, height: 184 }))),

      // 2 — Purpose
      h(CompSection, { id: 'amb-purpose', n: '01', title: 'Local perspectives.', emphasis: 'Wider understanding.' },
        h('div', { className: 'ambsplit' },
          h('div', { className: 'compprose' },
            h('p', { className: 'lede' }, 'As a SIB Ambassador, you will help us discover overlooked stories and introduce relevant communities to our work.'),
            h('p', null, 'You might suggest an issue affecting your neighbourhood, share an article with a reading group or gather questions for a future discussion. Your contribution should help people understand an issue or participate meaningfully.')),
          h('figure', { className: 'ambfig' }, (function () { var a = artFor('amb-purpose', '4 / 3', '(min-width: 900px) 40vw, 92vw'); return a && h('img', { className: 'compart', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1266, height: 942, loading: 'lazy', style: a.focus ? { objectPosition: a.focus } : undefined }); })()))),

      // 3 — Monthly responsibilities
      h(CompSection, { id: 'amb-role', n: '02', title: 'Three contributions', emphasis: 'each month.' },
        h('ol', { className: 'ambduties' }, AMB_DUTIES.map(function (c, i) {
          return h('li', { key: i, className: 'ambduty' }, h('span', { className: 'ambduty__n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')), h('h3', null, c[0]), h('p', null, c[1]));
        })),
        h('div', { className: 'compsplit' },
          h('p', { className: 'compnote amb__note' }, 'You do not need to produce a finished article or organise a large event every month. Activities should fit the stated time commitment. Discuss scope with your coordinator if a task needs more time.'),
          h('div', { className: 'compbox' }, h('h3', null, 'Ground rules'),
            h('ul', { className: 'complist complist--tight' }, ['No compulsory recruitment quotas.', 'No mass tagging or unsolicited bulk messaging.', 'No payment to join, ever.'].map(function (t, i) { return h('li', { key: i }, t); }))))),

      // 4 — Support
      h(CompSection, { id: 'amb-support', n: '03', title: 'You will have', emphasis: 'support.' },
        h('ul', { className: 'complist ambgrid' }, AMB_SUPPORT.map(function (t, i) { return h('li', { key: i }, t); })),
        h('p', { className: 'compsec__flag' }, h(Flag, { ok: AMB.confirm.handbook.ok && AMB.confirm.coordinator.ok }, '[CONFIRM ORIENTATION, HANDBOOK, TEMPLATES AND COORDINATOR ARE READY · PROMISE NOTHING ELSE]'))),

      // 5 — Example activities
      h(CompSection, { id: 'amb-examples', n: '04', title: 'What could your', emphasis: 'contribution look like?' },
        h('div', { className: 'compsplit' },
          h('ul', { className: 'complist' }, AMB_EXAMPLES.map(function (t, i) { return h('li', { key: i }, t); })),
          h('div', { className: 'compbox' }, h('h3', null, 'Before you start'), h('p', null, 'Activities involving interviews, identifiable personal stories, events or external representation need prior approval and relevant consent.')))),

      // 6 — Recognition
      h(CompSection, { id: 'amb-recognition', n: '05', title: 'Recognition grounded', emphasis: 'in your work.' },
        h('div', { className: 'compprose' },
          h('p', { className: 'lede' }, 'Ambassadors who complete their agreed contributions can receive a verified service letter describing their role, dates and work completed.'),
          h('p', null, 'An optional public profile may be offered with your consent. Strong contributors may apply to help establish a campus or city chapter through a separate assessment process.'),
          h('p', { className: 'compsmall' }, 'Recognition reflects verified contributions, not acceptance alone. Time appears only as an estimate you report and SIB reviews, never as certified hours. Publication and progression to chapter leadership are not guaranteed.'),
          h('p', null, h(Flag, { ok: AMB.confirm.hours.ok }, '[DO NOT DESCRIBE HOURS AS CERTIFIED UNTIL A TRACKING AND VERIFICATION POLICY IS CONFIRMED]')))),

      // 7 — Who should apply
      h(CompSection, { id: 'amb-who', n: '06', title: 'Who should', emphasis: 'apply?' },
        h('figure', { className: 'ambwide' }, (function () { var a = artFor('amb-who', '16 / 9', '(min-width: 1280px) 1200px, 100vw'); return a && h('img', { className: 'compart', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1724, height: 962, loading: 'lazy', style: a.focus ? { objectPosition: a.focus } : undefined }); })()),
        h('div', { className: 'compsplit' },
          h('div', { className: 'compprose amb__flush' },
            h('p', { className: 'lede' }, 'We welcome people who are curious about social issues, attentive to their communities and willing to communicate thoughtfully.'),
            h('p', null, 'Previous titles or leadership experience are not required. Applicants without a relevant portfolio can complete an equivalent short task.'),
            h('p', null, 'Members of Youth for Sustainable Policy are welcome to apply through the same process. Appointment is not automatic, and SIB does not receive applicant information from YSP.')),
          details.length > 0 && h('dl', { className: 'ambdetails' }, details.map(function (r) {
            return h('div', { key: r[0] }, h('dt', null, r[0]), h('dd', null, r[1] || h(Flag, null, r[2] + ' · HIDDEN FROM THE PUBLIC PAGE UNTIL CONFIRMED')));
          })))),

      // 8 — Selection
      h(CompSection, { id: 'amb-selection', n: '07', title: 'How applications', emphasis: 'are reviewed.' },
        h('ol', { className: 'ambstages' }, AMB_STAGES.map(function (s, i) { return h('li', { key: i }, h('span', { className: 'ambstages__n' }, String(i + 1)), h('h3', null, s[0]), h('p', null, s[1])); })),
        h('div', { className: 'compsplit' },
          h('div', null, h('h3', { className: 'amb__subhead' }, 'What we look for'), h('ul', { className: 'complist' }, AMB_CRITERIA.map(function (t, i) { return h('li', { key: i }, t); }))),
          h('div', { className: 'compbox' }, h('h3', null, 'No following required'), h('p', null, 'A large personal following is not required. Applications are assessed on contribution potential, not institutional prestige or nationality.')))),

      // 9 — FAQ
      h(CompSection, { id: 'amb-faq', n: '08', title: 'Frequently asked', emphasis: 'questions' },
        h(S.Accordion, { items: ambFaq(), level: 3, className: 'compfaq' })),

      // 10 — Final call to action
      h('section', { className: 'compfinal', 'aria-labelledby': 'amb-final-h' }, h(Wrap, null, h('div', { className: 'compfinal__grid' },
        h('div', { className: 'compfinal__copy' },
          h('h2', { id: 'amb-final-h', className: 'compfinal__title' }, 'Start with a perspective worth sharing.'),
          h('p', { className: 'compfinal__body' }, 'Tell us about your community, the issues you notice and what you could contribute over 12 weeks.'),
          h(AmbApply, { label: 'Apply now' }),
          h('ul', { className: 'ambfoot' },
            h('li', null, h(AmbLink, { href: AMB.urls.terms, missing: '[REQUIRED]' }, 'Programme terms')),
            h('li', null, h(AmbLink, { href: AMB.urls.privacy, missing: '[REQUIRED]' }, 'Privacy notice')),
            h('li', null, AMB.contact ? h('a', { className: 'sib-link', href: 'mailto:' + AMB.contact }, 'Contact') : h(AmbLink, { missing: '[VERIFIED CONTACT REQUIRED]' }, 'Contact')))),
        h('div', { className: 'compfinal__art' }, (function () { var a = artFor('amb-closing', '4 / 3', '(min-width: 1024px) 40vw, 90vw'); return a ? h('img', { className: 'compart amb__closeart', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1268, height: 946, loading: 'lazy' }) : h('img', { className: 'compart', src: '/img/topic-community.webp', alt: '', width: 480, height: 480, loading: 'lazy' }); })())))),
      h('div', { className: 'ambband ambband--globe', 'aria-hidden': 'true' }, h('img', { src: '/img/amb-band-globe.webp', alt: '', width: 1774, height: 259, loading: 'lazy' }))));
}

/* =====================================================================
   SIB Start a Chapter
   Route: #chapters-start
   Shares the competition/ambassador editor tools. Everything configurable is in CHP.
   Chapters are listed with their accurate status (planned, trial team, provisional, recognised);
   organiser profiles are opt-in and centrally approved.
   ===================================================================== */
var CHP = {
  seoTitle: 'Start a Chapter | Social Issues Bubble',
  metaDescription: 'Bring Social Issues Bubble to your campus or city. Apply to organise a chapter: interview, a 30-day organising trial, then a 90-day provisional period before recognition.',
  status: 'open',                          // the form is live
  dates: { opens: '2026-11-03T00:00:00+08:00', deadline: '2026-12-31T23:59:59+08:00' },   // founding pilot window, set 3 November 2026
  pilotTeams: 3,                           // founding pilot size (up to)
  trialDays: 30, provisionalDays: 90,
  urls: { form: 'https://forms.gle/7jeBThpRZbDU5ik96', terms: '#chapter-terms', privacy: '#privacy' },
  contact: CONTACT.partnerships,   // update the live chapter form to match
  formTested: true,                          // live form supplied by the administrator on 2 November 2026
  // International chapters shown on the page, in this order, with their current status.
  international: [{ name: 'SIB India', status: 'Planned', note: 'Our first country chapter. Founding team forming.' }, { name: 'SIB UK', status: 'Planned', note: 'Founding team forming.' }],
  eligibility: { age: '16 and above. Organisers aged 16–17 need a parent or guardian’s written consent.', locations: 'Any campus or city, worldwide. One chapter per campus or city during the pilot.' },
  // Resolved 3 November 2026: Chapter Terms and Charter + Chapter Handbook (Claude Docs); Mei Tong acting chapters
  // coordinator; activities reviewed centrally 14 days ahead; no funding, fundraising or money handled in the pilot.
  confirm: {
    arrangements: { label: 'Application arrangements (form, interview scheduling, decision timing)', ok: true },
    charter: { label: 'Chapter charter and terms finalised', ok: true },
    review: { label: 'Local review process agreed', ok: true },
    coordinator: { label: 'Responsible coordinator appointed', ok: true },
    support: { label: 'Handbook, branding assets, templates and escalation route ready', ok: true },
    funding: { label: 'Any funding (the page promises none until confirmed)', ok: true }
  }
};
function chpState(now) {
  var d = CHP.dates;
  if (d.opens && d.deadline) { var t = now.getTime(); return t < Date.parse(d.opens) ? 'soon' : t <= Date.parse(d.deadline) ? 'open' : 'closed'; }
  return CHP.status === 'open' ? 'open' : CHP.status === 'closed' ? 'closed' : 'soon';
}
function chpUnresolved() {
  var out = [];
  if (!CHP.urls.form) out.push(['Chapter application Google Form URL', 'url']);
  if (CHP.urls.form && !CHP.formTested) out.push(['End-to-end test of the Google Form', 'confirm']);
  if (!CHP.urls.terms) out.push(['Chapter terms and charter summary URL', 'url']);
  if (!CHP.urls.privacy) out.push(['Privacy notice URL', 'url']);
  if (!CHP.contact) out.push(['Verified contact', 'url']);
  if (!CHP.eligibility.age) out.push(['Age eligibility', 'confirm']);
  if (!CHP.eligibility.locations) out.push(['Eligible campuses or cities', 'confirm']);
  if (!CHP.dates.deadline) out.push(['Application window dates', 'confirm']);
  Object.keys(CHP.confirm).forEach(function (k) { if (!CHP.confirm[k].ok) out.push([CHP.confirm[k].label, 'confirm']); });
  return out;
}
function ChpEditorBar(p) {
  var _c = useState(false), open = _c[0], setOpen = _c[1], items = chpUnresolved();
  return h('aside', { className: 'compeditor', 'aria-label': 'Editor tools (not part of the public page)' }, h(Wrap, null,
    h('div', { className: 'compeditor__row' },
      h('p', { className: 'compeditor__status' }, h('span', { className: 'compeditor__badge' }, 'Draft · do not publish'), ' ', items.length + ' items to resolve'),
      h('div', { className: 'compeditor__controls' },
        h('label', { className: 'compeditor__ctl' }, h('input', { type: 'checkbox', checked: p.on, onChange: function (e) { p.setOn(e.target.checked); } }), ' Show editor notes'),
        h('label', { className: 'compeditor__ctl' }, 'Preview state ',
          h('select', { value: p.sim, onChange: function (e) { p.setSim(e.target.value); } },
            h('option', { value: 'auto' }, 'Live now: ' + AMB_STATES[p.live]),
            Object.keys(AMB_STATES).map(function (k) { return h('option', { key: k, value: k }, AMB_STATES[k]); }))),
        h('button', { type: 'button', className: 'compeditor__btn', 'aria-expanded': open, onClick: function () { setOpen(!open); } }, open ? 'Hide list' : 'To resolve'))),
    open && h('div', { className: 'compeditor__panel' },
      h('div', null, h('p', { className: 'sib-meta' }, 'Unresolved in the page settings'),
        h('ul', { className: 'compeditor__list' }, items.map(function (it, i) { return h('li', { key: i, className: 'is-' + it[1] }, it[0]); }))),
      h('div', null, h('p', { className: 'sib-meta' }, 'Launch controls'),
        h('ul', { className: 'compeditor__list' }, [
          'Keep this page unpublished until application arrangements, eligibility, charter, local review process and responsible coordinator are confirmed.',
          'List chapters only with their accurate current status; never name organisers without consent.',
          'Label trial teams, provisional chapters and recognised chapters accurately wherever they appear.',
          'Public chapter profiles are opt-in and centrally approved.',
          'Never publish applicants’ private contact details.',
          'No national leadership titles for individual applicants.'
        ].map(function (t, i) { return h('li', { key: i }, t); })),
        h('p', { className: 'compeditor__note' }, 'Editor tools appear only in this prototype. In production they belong in the CMS or handover notes.')))));
}
function ChpApply(p) {
  var st = useCompEd().state;
  var label = 'Apply to organise a chapter';
  if (st === 'open' && CHP.urls.form && CHP.formTested)
    return h('a', { className: 'sib-btn sib-btn--primary sib-btn--l', href: CHP.urls.form, target: '_blank', rel: 'noopener', 'data-track': 'chp-apply-click' },
      h('span', { className: 'sib-btn__label' }, label, h(S.VisuallyHidden, null, ' (opens the Google Form in a new tab)')), h(S.Icon, { name: 'external-link', size: 20, className: 'sib-btn__end' }));
  var off = st === 'closed' ? 'Applications closed' : st === 'open' ? 'Application form coming soon' : 'Applications not yet open';
  return h('span', { className: 'compsubmit' },
    h('button', { type: 'button', className: 'sib-btn sib-btn--primary sib-btn--l', disabled: true }, h('span', { className: 'sib-btn__label' }, off)),
    !CHP.urls.form && h(Flag, { kind: 'url' }, p.final ? '[GOOGLE FORM URL REQUIRED]' : '[CHAPTER APPLICATION GOOGLE FORM URL REQUIRED]'),
    CHP.urls.form && !CHP.formTested && h(Flag, { kind: 'url' }, '[TEST THE FORM BEFORE ENABLING]'));
}
function ChpStatus() {
  var st = useCompEd().state;
  return h('p', { className: cx('compstatus', st === 'open' ? 'is-open' : 'is-closed') }, h('span', { className: 'compstatus__dot', 'aria-hidden': 'true' }), AMB_STATES[st]);
}

var CHP_TEAM = [
  ['Chapter Lead', 'Coordinates plans, supports the team and submits updates.'],
  ['Editorial Lead', 'Develops pitches, checks sources and works with SIB’s central editorial team.'],
  ['Community Lead', 'Coordinates outreach, discussions and participant care.']
];
// label: the status a team carries during that stage (used consistently wherever chapters appear)
var CHP_PATH = [
  { t: 'Application', d: 'Explain the local need, intended audience, your availability and a realistic first project.' },
  { t: 'Interview', d: 'If shortlisted, a 30-minute video interview within 14 days of applying, about your judgement, collaboration and understanding of SIB. Decisions follow within 7 days.' },
  { t: '30-day organising trial', d: 'Recruit two co-organisers, complete introductory requirements and deliver one small approved activity.', label: 'Trial team', dur: '30 days' },
  { t: 'Provisional chapter', d: 'Sign the chapter charter, complete onboarding and agree a 90-day plan.', label: 'Provisional chapter', dur: '90 days, starting after the trial' },
  { t: '90-day review', d: 'Demonstrate consistent activity, responsible conduct, teamwork and reporting.', label: 'Provisional chapter', dur: 'At the end of the 90 days' },
  { t: 'Recognised chapter', d: 'Receive internal recognition to operate under the agreed SIB chapter charter, subject to ongoing review.', label: 'Recognised chapter' }
];
var CHP_IDEAS = ['A small reading discussion using a published SIB article.', 'An essay-writing session connected to an approved competition.', 'A researched local article pitch.', 'A moderated discussion with an existing student society.'];
var CHP_MAY = ['Propose activities and editorial ideas.', 'Use approved assets within its charter.', 'Invite voluntary participation in approved activities.', 'Maintain its authorised local operational records.', 'Request support and raise concerns.'];
var CHP_APPROVAL = ['Publishing in SIB’s name.', 'Opening branded accounts or websites.', 'Announcing partnerships.', 'Running public events.', 'Using participant photographs or identifiable stories.', 'Collecting, spending or transferring money.', 'Entering contracts or making commitments on SIB’s behalf.'];
var CHP_SUPPORT = ['Chapter handbook and charter.', 'Approved branding assets.', 'Activity and reporting templates.', 'Central editorial review.', 'A designated chapters coordinator.', 'A complaints and escalation route.'];
var CHP_CRITERIA = ['A reliable, collaborative founding team.', 'A clear local purpose.', 'Useful and proportionate activities.', 'Responsible editorial judgement.', 'Respectful participant care.', 'Accurate reporting and appropriate handling of information.', 'Capacity to operate within the agreed charter.'];
function chpFaq() {
  var P = function (t) { return h('p', null, t); };
  return [
    { id: 'alone', title: 'Can I apply alone?', content: P('Yes. You will need two co-organisers before progressing beyond the trial.') },
    { id: 'country', title: 'Can I establish a country chapter?', content: P('Yes. SIB India and SIB UK are our first planned country chapters, and you can apply to help found either one, or to start a chapter for another country, campus or city.') },
    { id: 'amb', title: 'Must I already be a SIB ambassador?', content: h('p', null, 'No. Ambassador experience can provide relevant evidence, but applications are assessed individually. Read about the ', h('a', { className: 'sib-link', href: '#ambassadors' }, 'Founding Ambassador Programme'), '.') },
    { id: 'pub', title: 'Can our chapter publish independently?', content: P('Publication in SIB’s name requires central editorial approval.') },
    { id: 'funds', title: 'Can we raise funds?', content: P('No. SIB does not fund chapters in the pilot, and chapters do not fundraise or handle money. Activities are designed to be free to run and free to attend.') },
    { id: 'inactive', title: 'What if our team becomes inactive?', content: P('Contact the coordinator. A chapter may pause, complete a handover or close under the charter.') }
  ];
}

function Chapters() {
  var live = chpState(new Date());
  var _o = useState(!LIVE), on = _o[0], setOn = _o[1];
  var _s = useState('auto'), sim = _s[0], setSim = _s[1];
  var state = sim === 'auto' ? live : sim;
  var el = CHP.eligibility, d = CHP.dates;
  var details = [['Age', el.age, '[AGE ELIGIBILITY]'], ['Where', el.locations, '[ELIGIBLE CAMPUSES OR CITIES]'], ['Apply by', ambFmt(d.deadline), '[APPLICATION WINDOW DATES]']].filter(function (r) { return r[1] || on; });
  var total = CHP.trialDays + CHP.provisionalDays;
  return h(CompEd.Provider, { value: { on: on, state: state } },
    h('div', { className: cx('comp amb chp', on && 'is-editing') },
      !LIVE && h(ChpEditorBar, { on: on, setOn: setOn, sim: sim, setSim: setSim, live: live }),

      // 1 — Hero
      h('header', { className: 'comphero' }, h(Wrap, null, h('div', { className: 'comphero__grid' },
        h('div', { className: 'comphero__copy' },
          h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, { label: 'Get involved', href: '#get-involved' }, { label: 'Start a chapter' }] }),
          h(ChpStatus),
          h('p', { className: 'sib-meta comphero__eyebrow' }, 'Build a local SIB community'),
          h('h1', { className: 'comphero__title amb__title' }, 'Start a conversation where you are.'),
          h('div', { className: 'comphero__body' },
            h('p', null, 'Bring Social Issues Bubble to your campus or city through thoughtful discussions, local story ideas and accessible editorial activities.'),
            h('p', null, 'We are inviting applications from people ready to build a small, dependable organising team. The founding pilot will support up to ' + CHP.pilotTeams + ' organising teams before wider expansion.')),
          h('div', { className: 'comphero__ctas' }, h(ChpApply), h(InPageButton, { to: 'chp-pathway', variant: 'secondary', size: 'l' }, 'Understand the process')),
          h('dl', { className: 'compfacts amb__facts' }, [['Type', 'Country, campus and city chapters'], ['Team', 'Three-person founding team'], ['Trial', CHP.trialDays + '-day organising trial'], ['Review', CHP.provisionalDays + '-day provisional review period']].map(function (f) { return h('div', { key: f[0], className: 'compfacts__item' }, h('dt', null, f[0]), h('dd', null, f[1])); }))),
        h('div', { className: 'comphero__art chp__heroart' }, (function () { var a = artFor('chapters-hero', '4 / 3', '(min-width: 1024px) 50vw, 92vw'); return a ? h('img', { className: 'compart chp__cutout', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1292, height: 969, fetchpriority: 'high' }) : h('img', { className: 'compart amb__art chp__art', src: '/img/event-roundtable-800.webp', alt: '', width: 800, height: 533, fetchpriority: 'high' }); })())))),

      // 2 — Purpose
      h(CompSection, { id: 'chp-purpose', n: '01', title: 'A local home for', emphasis: 'thoughtful discussion.' },
        h('div', { className: 'compprose' },
          h('p', { className: 'lede' }, 'SIB chapters connect local experiences with wider social questions. They can host reading discussions, support essay-writing sessions and develop story pitches for the central editorial team.'),
          h('p', null, 'A successful chapter creates useful work and a welcoming community through consistent, manageable activities.')),
        h('h3', { className: 'amb__subhead chpintl__h' }, 'International chapters'),
        h('ul', { className: 'chpintl' }, CHP.international.map(function (c) { return h('li', { key: c.name, className: 'chpintl__item' }, h('span', { className: 'soon__tag' }, c.status), h('p', { className: 'chpintl__name' }, c.name), h('p', { className: 'chpintl__note' }, c.note), h('a', { className: 'sib-link', href: CHP.urls.form, target: '_blank', rel: 'noopener' }, 'Help set it up →')); }),
          h('li', { className: 'chpintl__item chpintl__item--open' }, h('span', { className: 'soon__tag' }, 'Open'), h('p', { className: 'chpintl__name' }, 'Your country, campus or city'), h('p', { className: 'chpintl__note' }, 'Apply to start the next SIB° chapter.'), h('a', { className: 'sib-link', href: CHP.urls.form, target: '_blank', rel: 'noopener' }, 'Apply →'))),
        h('p', { className: 'compsmall' }, 'Chapters are listed with their current status: planned, trial team, provisional or recognised. Organisers are named only with their consent.')),

      // 3 — Founding team
      h(CompSection, { id: 'chp-team', n: '02', title: 'Start with', emphasis: 'three people.' },
        h('ol', { className: 'ambduties' }, CHP_TEAM.map(function (r, i) { return h('li', { key: i, className: 'ambduty' }, h('span', { className: 'ambduty__n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')), h('h3', null, r[0]), h('p', null, r[1])); })),
        h('p', { className: 'compnote amb__gap' }, 'You may apply before finding your co-organisers. During the trial, you will need to recruit two suitable people. Recruitment support is not guaranteed.')),

      // 4 — Pathway
      h(CompSection, { id: 'chp-pathway', n: '03', title: 'The chapter', emphasis: 'pathway.' },
        h('p', { className: 'compintro' }, 'Six stages, in order. The ' + CHP.provisionalDays + '-day provisional period begins only after the ' + CHP.trialDays + '-day organising trial ends, so from a successful interview to a recognised chapter takes at least ' + total + ' days.'),
        h('div', { className: 'chpspan', role: 'img', 'aria-label': 'Timeline after the interview: a ' + CHP.trialDays + '-day organising trial, followed by a ' + CHP.provisionalDays + '-day provisional period ending in a review, then recognition.' },
          h('span', { className: 'chpspan__seg chpspan__seg--trial', style: { flexGrow: CHP.trialDays } }, h('b', null, 'Trial team'), ' ' + CHP.trialDays + ' days'),
          h('span', { className: 'chpspan__seg chpspan__seg--prov', style: { flexGrow: CHP.provisionalDays } }, h('b', null, 'Provisional chapter'), ' ' + CHP.provisionalDays + ' days, then review'),
          h('span', { className: 'chpspan__end' }, 'Recognised')),
        h('ol', { className: 'chppath' }, CHP_PATH.map(function (s, i) {
          return h('li', { key: i, className: 'chppath__item' },
            h('span', { className: 'chppath__n', 'aria-hidden': 'true' }, i + 1),
            h('div', { className: 'chppath__body' },
              h('h3', null, s.t),
              (s.label || s.dur) && h('p', { className: 'chppath__meta' }, s.label && h('span', { className: 'chppath__label' }, s.label), s.dur && h('span', null, s.dur)),
              h('p', null, s.d)));
        })),
        h('p', { className: 'compnote' }, 'Completing a stage does not guarantee progression. Feedback and a clear outcome should be provided at each review.'),
        h('p', { className: 'compsec__flag' }, h(Flag, { ok: CHP.confirm.review.ok && CHP.confirm.arrangements.ok }, '[CONFIRM APPLICATION ARRANGEMENTS AND THE LOCAL REVIEW PROCESS]'))),

      // 5 — First project ideas
      h(CompSection, { id: 'chp-ideas', n: '04', title: 'Begin with something', emphasis: 'achievable.' },
        h('div', { className: 'compsplit' },
          h('ul', { className: 'complist' }, CHP_IDEAS.map(function (t, i) { return h('li', { key: i }, t); })),
          h('div', { className: 'compbox' }, h('h3', null, 'Not required to qualify'), h('p', null, 'Large events, fundraising and rapid recruitment are not required to qualify.')))),

      // 6 — Authority and responsibilities
      h(CompSection, { id: 'chp-authority', n: '05', title: 'Authority and', emphasis: 'responsibilities.' },
        h('div', { className: 'chpcompare' },
          h('div', { className: 'chpcompare__col chpcompare__col--may' }, h('h3', null, 'A chapter may'), h('ul', { className: 'complist complist--tight' }, CHP_MAY.map(function (t, i) { return h('li', { key: i }, t); }))),
          h('div', { className: 'chpcompare__col chpcompare__col--ask' }, h('h3', null, 'Prior written approval is required for'), h('ul', { className: 'complist complist--tight' }, CHP_APPROVAL.map(function (t, i) { return h('li', { key: i }, t); })))),
        h('div', { className: 'compsplit' },
          h('div', { className: 'compbox chp__pilot' }, h('h3', null, 'Initial pilot'), h('p', null, 'No independent fundraising or financial accounts.')),
          h('div', { className: 'compbox' }, h('h3', null, 'What recognition means'), h('p', null, 'SIB chapter recognition is an internal organisational designation. It does not establish local legal registration, university recognition or permission to operate. Relevant local requirements must be checked before activities begin.')))),

      // 7 — Support
      h(CompSection, { id: 'chp-support', n: '06', title: 'Support for', emphasis: 'founding teams.' },
        h('ul', { className: 'complist ambgrid' }, CHP_SUPPORT.map(function (t, i) { return h('li', { key: i }, t); })),
        h('p', { className: 'compsec__flag' }, h(Flag, { ok: CHP.confirm.support.ok && CHP.confirm.coordinator.ok }, '[CONFIRM THESE ARE READY · DO NOT MENTION FUNDING UNLESS CONFIRMED]'))),

      // 8 — Review criteria
      h(CompSection, { id: 'chp-criteria', n: '07', title: 'What makes a chapter', emphasis: 'ready?' },
        h('div', { className: 'compsplit' },
          h('ul', { className: 'complist' }, CHP_CRITERIA.map(function (t, i) { return h('li', { key: i }, t); })),
          h('div', { className: 'compbox' }, h('h3', null, 'Not a numbers game'), h('p', null, 'Follower counts, membership numbers and event size are never the sole measure of a chapter’s success.')))),

      // 9 — FAQ
      h(CompSection, { id: 'chp-faq', n: '08', title: 'Frequently asked', emphasis: 'questions' },
        h(S.Accordion, { items: chpFaq(), level: 3, className: 'compfaq' })),

      // 10 — Final call to action
      h('section', { className: 'compfinal', 'aria-labelledby': 'chp-final-h' }, h(Wrap, null, h('div', { className: 'compfinal__grid' },
        h('div', { className: 'compfinal__copy' },
          h('h2', { id: 'chp-final-h', className: 'compfinal__title' }, 'Build something your community can sustain.'),
          h('p', { className: 'compfinal__body' }, 'Tell us who you want to reach, why a chapter would help and what your first small project could be.'),
          details.length > 0 && h('dl', { className: 'ambdetails chp__details' }, details.map(function (r) { return h('div', { key: r[0] }, h('dt', null, r[0]), h('dd', null, r[1] || h(Flag, null, r[2] + ' · HIDDEN FROM THE PUBLIC PAGE UNTIL CONFIRMED'))); })),
          h(ChpApply, { final: true }),
          h('ul', { className: 'ambfoot' },
            h('li', null, h(AmbLink, { href: CHP.urls.terms, missing: '[REQUIRED]' }, 'Chapter terms and charter summary')),
            h('li', null, h(AmbLink, { href: CHP.urls.privacy, missing: '[REQUIRED]' }, 'Privacy notice')),
            h('li', null, CHP.contact ? h('a', { className: 'sib-link', href: 'mailto:' + CHP.contact }, 'Contact') : h(AmbLink, { missing: '[VERIFIED CONTACT REQUIRED]' }, 'Contact')))),
        h('div', { className: 'compfinal__art chp__finalart' }, (function () { var a = artFor('chapters-closing', 1, '(min-width: 1024px) 40vw, 80vw'); return a ? h('img', { className: 'compart chp__cutout', src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 916, height: 916, loading: 'lazy' }) : h('img', { className: 'compart', src: '/img/our-work.webp', alt: '', width: 1200, height: 800, loading: 'lazy' }); })()))))));
}


/* Catalogue (topics, people, publications) lives in src/content/catalog.js. */
var RC_SIZES = '(min-width: 1280px) 400px, (min-width: 720px) 45vw, 90vw';
// Where a wide crop (16:9, 21:9) should anchor when the subject sits high in the 3:2 artwork.
var WIDE_FOCUS = { 'brief-02': '50% 28%' };
// Batch 04: podcast, Review and event art. Concept illustrations; titles and issue details stay live text.
function epArt(id) { var pc = artFor(id, 1, '160px') || artFor('podcast', 1, '160px'); if (pc) return pc; return { src: '/img/' + id + '-800.webp', srcSet: '/img/' + id + '-400.webp 400w, img/' + id + '-800.webp 800w', sample: true }; }
var EVENT_ART = { Roundtable: ['roundtable', 'Illustration: people seated around a Lilac oval table with papers, seen from above.'], Workshop: ['workshop', 'Illustration: hands editing pages with a pencil on a worktable, seen from above.'], 'Listening session': ['listening', 'Illustration: small groups at round tables under hanging Acid and Red lights.'] };
function eventImg(format) { var e = EVENT_ART[format]; if (!e) return undefined; var b = '/img/event-' + e[0]; return { src: b + '-800.webp', srcSet: b + '-400.webp 400w, ' + b + '-800.webp 800w', sizes: '(min-width: 640px) 240px, 90vw', alt: e[1], sample: true }; }
function authorsOf(p) { return (p.authors || [p.author]).map(function (id) { return P[id]; }).filter(Boolean); }
function authorNames(p) { var n = authorsOf(p).map(function (a) { return a.name; }); return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0] || ''; }
function pname(person) { return person.name + (person.real ? '' : ' (sample)'); }
// Same rule as AuthorCard: first letter of each word, at most two.
function initialsOf(name) { return name.split(/\s+/).map(function (w) { return w.replace(/[^A-Za-z]/g, '')[0] || ''; }).join('').slice(0, 2).toUpperCase(); }
function ratioOf(r) { if (!r) return 0.8; var m = String(r).split('/'); return m.length === 2 ? parseFloat(m[0]) / parseFloat(m[1]) : 1; }
// Supplied artwork (public/art/, processed by scripts/art.mjs). Picks the closest shape to the slot:
// 16x9 featured, 4x3 cards, 3x4 magazine covers, 1x1 portraits and podcast. Falls back to the next best shape.
var SHAPE_ORDER = { '16x9': ['16x9', '3x2', '4x3', '1x1', '3x4'], '4x3': ['4x3', '3x2', '16x9', '1x1', '3x4'], '1x1': ['1x1', '4x3', '3x2', '3x4', '16x9'], '3x4': ['3x4', '1x1', '4x3', '3x2', '16x9'] };
function shapeFor(ratio) { var r = typeof ratio === 'number' ? ratio : ratioOf(ratio); return r >= 1.55 ? '16x9' : r >= 1.12 ? '4x3' : r >= 0.9 ? '1x1' : '3x4'; }
function artFor(key, ratio, sizes) {
  var a = ART[key]; if (!a) return null;
  var shape = SHAPE_ORDER[shapeFor(ratio)].filter(function (k) { return a[k]; })[0]; if (!shape) return null;
  var e = a[shape], big = e.srcSet[e.srcSet.length - 1];
  var want = shapeFor(ratio);
  var out = { src: big[0], srcSet: e.srcSet.map(function (x) { return x[0] + ' ' + x[1] + 'w'; }).join(', '), sizes: sizes || (want === '16x9' ? '(min-width: 1280px) 60vw, 100vw' : '(min-width: 1280px) 30vw, (min-width: 720px) 45vw, 90vw'), alt: e.alt || '', sample: false, supplied: true };
  if (e.credit) out.credit = e.credit;
  if (e.position) out.focus = e.position;
  out.shape = shape;
  return out;
}
// Portraits: public/art/portrait-<first name>-1x1.jpg
function slugName(name) { return String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s.]+/)[0].replace(/[^a-z0-9-]/g, ''); }
function portraitFor(name, px) { var a = artFor('portrait-' + slugName(name), 1, (px || 120) + 'px'); return a ? a : null; }
function AuthorCardP(p) { var pic = portraitFor(String(p.name).replace(/ \(sample\)$/, ''), p.size === 'l' ? 240 : 120); return h(S.AuthorCard, pic ? Object.assign({}, p, { photo: { src: pic.src, srcSet: pic.srcSet, sizes: pic.sizes } }) : p); }
function Avatar(p) {
  var pic = portraitFor(p.name, p.size);
  if (!pic) return h('span', { className: p.className, 'aria-hidden': 'true' }, p.text != null ? p.text : initialsOf(p.name));
  return h('span', { className: cx(p.className, 'has-photo') }, h('img', { src: pic.src, srcSet: pic.srcSet, sizes: pic.sizes, alt: '', loading: 'lazy', decoding: 'async', width: p.size || 120, height: p.size || 120 }));
}
function coverImg(id, ratio, sizes) {
  var sup = artFor(id, ratio, sizes); if (sup) return Object.assign(sup, { alt: sup.alt || COVERS[id] || '' });
  if (!COVERS[id]) return null;
  var tall = ratioOf(ratio) < 1.15, b = '/img/cover-' + id + (tall ? '-card' : '');
  return { src: b + (tall ? '-1024' : '-1536') + '.webp', srcSet: tall ? b + '-560.webp 560w, ' + b + '-1024.webp 1024w' : b + '-800.webp 800w, ' + b + '-1536.webp 1536w',
    sizes: sizes || (tall ? '(min-width: 1280px) 30vw, (min-width: 720px) 45vw, 90vw' : '(min-width: 1280px) 60vw, 100vw'), alt: COVERS[id], sample: !(PB[id] && PB[id].real), focus: !tall && WIDE_FOCUS[id] || undefined };
}
var COUNT = {}; TOPICS.forEach(function (t) { COUNT[t.id] = PUBS.filter(function (p) { return p.topics.indexOf(t.id) > -1; }).length; });
function pubsFor(tid) { return PUBS.filter(function (p) { return p.topics.indexOf(tid) > -1; }); }
function linked(tid) { var s = {}; LINKS.forEach(function (l) { if (l[0] === tid) s[l[1]] = 1; if (l[1] === tid) s[l[0]] = 1; }); return Object.keys(s); }

// Deterministic force layout inside a 100×100 square (no overlaps).
function layout(ids, links, scale) {
  var n = ids.length, nodes = ids.map(function (id, i) { var a = i / n * Math.PI * 2 - Math.PI / 2; var r = 30 + (i % 3) * 6; return { id: id, x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r, r: Math.min(15, (5.2 + COUNT[id] * 1.9) * (scale || 1)) }; });
  var idx = {}; nodes.forEach(function (d, i) { idx[d.id] = i; });
  var L = links.filter(function (l) { return idx[l[0]] != null && idx[l[1]] != null; });
  for (var it = 0; it < 420; it++) {
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) {
      var a = nodes[i], b = nodes[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || .01, min = (a.r + b.r) * 0.97;
      if (d < min) { var f = (min - d) / d * .5; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; }
    }
    L.forEach(function (l) { var a = nodes[idx[l[0]]], b = nodes[idx[l[1]]], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || .01, want = a.r + b.r + 1; var f = (d - want) / d * .012; a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f; });
    nodes.forEach(function (d) { d.x += (50 - d.x) * .004; d.y += (50 - d.y) * .004; d.x = Math.max(d.r + 1, Math.min(99 - d.r, d.x)); d.y = Math.max(d.r + 1, Math.min(99 - d.r, d.y)); });
  }
  return nodes.map(function (d) { return { id: d.id, label: T[d.id].label, x: +d.x.toFixed(2), y: +d.y.toFixed(2), r: +d.r.toFixed(2), count: COUNT[d.id], tone: T[d.id].tone }; });
}
var ALL_MAP = layout(TOPICS.map(function (t) { return t.id; }), LINKS, 1);
var HERO_IDS = TOPICS.slice().sort(function (a, b) { return COUNT[b.id] - COUNT[a.id]; }).slice(0, 10).map(function (t) { return t.id; });
var HERO_MAP = layout(HERO_IDS, LINKS, 1.25);
var HERO_LINKS = LINKS.filter(function (l) { return HERO_IDS.indexOf(l[0]) > -1 && HERO_IDS.indexOf(l[1]) > -1; });

/* ---------------- Routing (plain #name hashes) ---------------- */
var STATIC = ['home', 'publications', 'research', 'perspectives', 'dialogues', 'review', 'podcast', 'topics', 'contributors', 'our-work', 'events', 'about', 'get-involved', 'standards', 'impact', 'contact', 'partners', 'not-found', 'essay-competition-2026', 'ambassadors', 'chapters-start', 'privacy', 'ambassador-terms', 'ambassador-tracking-policy', 'chapter-terms'];
function parse(hash) {
  var hs = (hash || '').replace(/^#/, '');
  if (!hs) return { page: 'home' };
  if (STATIC.indexOf(hs) > -1 && !HELD[hs]) return { page: hs };
  var m = /^(topic|article|report|episode|contributor)-(.+)$/.exec(hs);
  if (m) {
    var ok = { topic: T, article: PB, report: PB, episode: PB, contributor: P }[m[1]][m[1] === 'contributor' ? 'contributor-' + m[2] : m[2]];
    if (ok) return { page: m[1], id: m[1] === 'contributor' ? 'contributor-' + m[2] : m[2] };
  }
  return null; // not a route: maybe an in-page anchor
}
function linkTo(p) { return p.kind === 'research' ? '#report-' + p.id : p.kind === 'podcast' ? '#episode-' + p.id : p.kind === 'review' ? '#review' : '#article-' + p.id; }
function personHref(id) { return '#' + id; }

var HAS = function (k) { return PUBS.some(function (p) { return p.kind === k; }); };
var NAV = [['publications', 'Publications'], ['perspectives', 'Perspectives'], ['topics', 'Topics'], ['research', 'Research', 'research'], ['podcast', 'Podcast', 'podcast'], ['review', 'The SIB Review', 'review']];
var SECONDARY = [['about', 'About'], ['our-work', 'Our work'], ['events', 'Events'], ['contributors', 'Our Team'], ['get-involved', 'Get involved'], ['standards', 'Editorial standards'], ['impact', 'Impact & transparency'], ['partners', 'Partners'], ['contact', 'Contact']];
var SECTION_OF = { ambassadors: 'get-involved', 'chapters-start': 'get-involved', article: 'perspectives', dialogues: 'publications', report: 'research', episode: 'podcast', topic: 'topics', contributor: 'contributors' };


/* ---------------- Homepage text motion ----------------
   Each effect runs once, when its element first scrolls into view.
   Reduced motion: text is shown as is. Screen readers always get the plain text. */
// Motion plays for every visitor (owner's decision, Dec 2026); set this back to the media query to honour Reduce motion.
var REDUCED = false;
// Fires once the element's top edge passes the lower fifth of the viewport, however tall the element is.
function useInView(ref) {
  var _s = useState(false), seen = _s[0], setSeen = _s[1];
  useEffect(function () {
    if (seen) return;
    if (REDUCED || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    if (!ref.current) return;
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { setSeen(true); io.disconnect(); } }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    io.observe(ref.current);
    var t = setTimeout(function () { setSeen(true); }, 12000); // never leave text hidden
    return function () { io.disconnect(); clearTimeout(t); };
  }, [seen]);
  return seen;
}
// Reveal: wraps a block and adds is-in once seen; CSS decides what moves (tx-sweep, tx-bubble).
function Reveal(p) {
  var ref = useRef(null), seen = useInView(ref);
  return h(p.as || 'div', { ref: ref, className: cx('tx-' + p.kind, seen && 'is-in', REDUCED && 'is-still', p.className) }, p.children);
}
// 1 · Collision drop: words fall and bump into place.
function DropText(p) {
  var ref = useRef(null), seen = useInView(ref), n = 0;
  return h('span', { ref: ref, className: cx('tx-drop', seen && 'is-in', REDUCED && 'is-still') },
    p.lines.map(function (line, li) {
      return h(F, { key: li }, li > 0 && ' ', li > 0 && h('br'), line.split(' ').map(function (w, wi) {
        var d = (n++) * 0.08;
        return h(F, { key: wi }, wi > 0 && ' ', h('span', { className: 'tx-drop__w', style: { animationDelay: d + 's' } }, w));
      }));
    }),
    p.after && h('span', { className: 'tx-drop__w', style: { animationDelay: (n * 0.08 + 0.05) + 's' } }, p.after));
}
// 5 · Signal scramble: characters flicker, then lock in left to right.
var SCR = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789°#';
function scrambleOf(t) { return t.split('').map(function (c) { return c === ' ' || c === '·' ? c : SCR[Math.floor(Math.random() * SCR.length)]; }).join(''); }
function Scramble(p) {
  var ref = useRef(null), seen = useInView(ref);
  var _d = useState(p.text), shown = _d[0], setShown = _d[1];
  useLayoutEffect(function () { if (!REDUCED) setShown(scrambleOf(p.text)); }, [p.text]);
  useEffect(function () {
    if (!seen || REDUCED) return;
    // Always about a second long, so even two characters visibly flicker; characters lock left to right.
    var t = p.text, dur = Math.max(1000, t.length * 60), delay = p.delay || 0, t0 = performance.now(), id;
    function tick(now) {
      var e = now - t0 - delay;
      if (e < 0) { id = requestAnimationFrame(tick); return; }
      var out = t.split('').map(function (c, i) { var at = dur * (0.35 + 0.65 * (i + 1) / t.length); return e >= at || c === ' ' || c === '·' ? c : SCR[Math.floor(Math.random() * SCR.length)]; }).join('');
      setShown(out);
      if (e < dur) id = setTimeout(function () { requestAnimationFrame(tick); }, 45); else setShown(t);
    }
    id = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(id); clearTimeout(id); };
  }, [seen]);
  if (p.hidden) return h('span', { ref: ref, className: 'tx-scr' }, shown);
  return h('span', { ref: ref, className: 'tx-scr' }, h(S.VisuallyHidden, null, p.text), h('span', { 'aria-hidden': 'true' }, shown));
}
// 6 · Ring draw: an editor's ring circles one word. Use once per page.
function RingWord(p) {
  var ref = useRef(null), seen = useInView(ref);
  // Measure the ring's on-screen length so the dash closes exactly at any size (the stroke is non-scaling).
  useEffect(function () {
    var el = ref.current; if (!el) return;
    var path = el.querySelector('path'), svg = path && path.ownerSVGElement; if (!svg || !path.getTotalLength) return;
    function measure() {
      var r = svg.getBoundingClientRect(), sx = r.width / 160, sy = r.height / 70, tot = path.getTotalLength(), L = 0, prev = path.getPointAtLength(0);
      for (var i = 1; i <= 80; i++) { var pt = path.getPointAtLength(tot * i / 80); L += Math.hypot((pt.x - prev.x) * sx, (pt.y - prev.y) * sy); prev = pt; }
      svg.style.setProperty('--len', String(Math.ceil(L + 6)));
    }
    measure(); window.addEventListener('resize', measure);
    return function () { window.removeEventListener('resize', measure); };
  }, []);
  return h('span', { ref: ref, className: cx('tx-ring', seen && 'is-in', REDUCED && 'is-still') }, p.children,
    h('svg', { className: 'tx-ring__svg', viewBox: '0 0 160 70', preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' },
      h('path', { d: 'M150 30 C150 8 100 3 70 5 C30 7 6 18 8 38 C10 60 60 66 95 63 C130 60 152 50 148 26 C146 16 136 10 120 8' })));
}

/* ---------------- Shared pieces ---------------- */
function card(p, opts) {
  opts = opts || {};
  var image = opts.noImage ? undefined : Object.assign({ ratio: opts.ratio || '4 / 5', label: p.img.label || '[Editorial photograph]' }, p.img, opts.image || {});
  if (image && image.shape !== 'none') { var cv = coverImg(p.id, image.shape === 'circle' ? '1 / 1' : image.ratio); if (cv) Object.assign(image, cv); }
  return h(S.ArticleCard, { key: p.id, kind: p.kind, publication: p.pub, kicker: KIND[p.kind] + ' · ' + T[p.topics[0]].label, title: p.title, href: linkTo(p), standfirst: opts.standfirst ? p.standfirst : undefined,
    meta: (authorNames(p) ? authorNames(p) + ' · ' : '') + (p.kind === 'podcast' ? p.mins + ' min listen' : p.mins + ' min read'), sample: !p.real, size: opts.size, image: image, level: opts.level, className: opts.className });
}
// A preview of a format SIB° is preparing: art, what it will be, a way to help. No invented titles, findings or people.
function Soon(p) {
  return h('article', { className: cx('soon', p.className) },
    p.art ? h('div', { className: 'soon__art' }, p.art) : p.img && h('div', { className: 'soon__art' }, h('img', { src: p.img, srcSet: p.imgSet, sizes: p.imgSizes, alt: '', loading: 'lazy', decoding: 'async', style: p.imgFocus ? { objectPosition: p.imgFocus } : undefined })),
    h('div', { className: 'soon__body' }, h('span', { className: 'soon__tag' }, p.tag || 'Coming soon'), h(p.level || 'h3', { className: 'soon__t' }, p.title), h('p', { className: 'soon__d' }, p.body),
      p.cta && h(S.Button, { href: p.cta[1], variant: 'secondary', size: 's', iconEnd: 'arrow-right' }, p.cta[0])));
}
var RESEARCH_FORMATS = [['Research briefs', 'Structured, evidence-led briefs on one question at a time. Every finding carries its source, its method and its limits.', '/img/cover-brief-00-800.webp'], ['Data notes', 'Short notes that put one dataset in context: what it shows, what it can’t, and why it matters.', '/img/cover-brief-01-800.webp'], ['Explainers', 'Plain-language guides that unpack complex social topics, made to be shared and taught.', '/img/cover-brief-02-800.webp']];
var PODCAST_BLURB = 'Audio-first conversations about the issues that won’t stay in their lanes, planned for Spotify and YouTube.';
var REVIEW_BLURB = 'A curated digital magazine and zine. Each issue takes one idea and follows it across every topic, with its own art direction.';
var DIALOGUE_FORMATS = [['Interviews', 'One-to-one conversations, printed with the question as well as the answer.', '/img/cover-between-languages-800.webp'], ['Roundtables', 'Several voices on one issue, moderated and lightly edited.', '/img/cover-clinic-queue-800.webp'], ['Guest columns', 'Voices from youth-led organisations and collaborators, in their own words.', '/img/cover-first-vote-800.webp']];
var EVENT_FORMATS = [['Roundtables', 'Small, facilitated conversations on one issue.', '/img/event-roundtable-800.webp'], ['Workshops', 'Hands-on sessions on writing, research and design.', '/img/event-workshop-800.webp'], ['Listening sessions', 'We go where the issue is and write down what people tell us.', '/img/event-listening-800.webp']];
// Team roster. r[2] is a PEOPLE id (links to their profile) or a plain name; leave it out to show the role as open.
// Only people who have accepted their role are named here.
var DEPT_INTRO = {
  'Editorial & Zine': 'Commissions, edits and publishes everything SIB° puts out, from essays and perspectives to The SIB Review zine, and checks every claim against its sources.',
  'Creative & Design': 'Gives SIB° its look and its reach: the visual identity, illustration and covers, and the video and social channels that bring each piece to new readers.',
  'Interviews & Audio': 'Turns conversations into journalism: interviews, roundtables and The Bubble Podcast, each published with a full transcript.',
  'Partnerships & Outreach': 'Builds SIB°’s network beyond the page: partner organisations, the Founding Ambassadors and student chapters.'
};
var TEAM = { lead: ['Founder and Editor-in-Chief', 'Sets SIB°’s direction, edits the publication, and leads the website, LinkedIn and shared content calendar.', 'contributor-mei-tong'],
  groups: [['Editorial & Zine', [['Director of Editorial & Zine', 'Runs the publishing calendar, edits every piece and leads the SIB° Review zine.', 'contributor-ryna'], ['Research & Discussions Member', 'Research briefs, source checks and discussion prompts.', 'Varshitha']]],
    ['Creative & Design', [['Director of Creative & Design', 'Visual identity, infographics, covers and art direction.', 'Tasya'], ['TikTok Lead', 'Content strategy, creative concepts and campaigns for SIB° on TikTok.', 'contributor-naya'], ['Social Media & Marketing', 'Instagram, campaigns and audience growth.', 'Sofia'],
    ['Social Media & Marketing', 'Campaigns, audience growth, and business and finance content.', 'contributor-leila']]],
    ['Interviews & Audio', [['Director of Interviews & Audio', 'Interviews, roundtables and The Bubble Podcast.', 'contributor-harman']]],
    ['Partnerships & Outreach', [['Director of Partnerships & Outreach', 'Collaborations, outreach and partner organisations.', 'contributor-edith'], ['Programmes Coordinator', 'Founding Ambassadors and chapters.', 'contributor-mei-tong', 'acting']]]] };
function TeamStructure() {
  var role = function (r, key) { var who = r[2] && P[r[2]], label = who ? who.name : r[2], suffix = r[3] ? ' (' + r[3] + ')' : '';
    return h('li', { key: key, className: cx('teamrole', label && 'is-filled') }, label && h(Avatar, { name: label, size: 64, className: 'teamrole__pic' }), h('p', { className: 'teamrole__t' }, r[0]), h('p', { className: 'teamrole__d' }, r[1]),
      who ? h('a', { className: 'teamrole__who', href: personHref(who.id) }, label + suffix)
        : label ? h('p', { className: 'teamrole__who' }, label + suffix)
        : h('a', { className: 'teamrole__open', href: '#get-involved' }, 'Open role · apply →')); };
  return h('div', { className: 'team' },
    h('ul', { className: 'team__lead' }, role(TEAM.lead, 'lead')),
    h('div', { className: 'team__groups' }, TEAM.groups.map(function (g) { return h('div', { key: g[0], className: 'team__group' }, h('p', { className: 'sib-meta team__gname' }, g[0]), DEPT_INTRO[g[0]] && h('p', { className: 'team__gintro' }, DEPT_INTRO[g[0]]), h('ul', null, g[1].map(function (r, i) { return role(r, i); }))); })),
    h('p', { className: 'team__note' }, 'A growing core team across four departments, supported by our contributing writers, Founding Ambassadors and chapter organisers. All roles are volunteer and remote.'));
}
// A wide artwork strip under a page masthead (supplied art only; renders nothing until the file exists).
function slugify(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function PageArt(p) {
  var a = artFor(p.k, '21 / 9', '(min-width: 1280px) 1200px, 100vw'); if (!a) return null;
  return h('div', { className: 'pageart' }, h(Wrap, null, h('figure', { className: 'pageart__fig' }, h('img', { src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, width: 1672, height: 941, decoding: 'async', fetchpriority: 'high', style: a.focus ? { objectPosition: a.focus } : undefined }))));
}
function Wrap(p) { return h('div', { className: cx('wrap', p.className), style: p.style }, p.children); }
function Section(p) { return h('section', { className: cx('sec', p.className), 'aria-labelledby': p.id ? p.id + '-h' : undefined, id: p.anchor }, h(Wrap, null, p.children)); }
// Compact editorial masthead for every inner page (the homepage keeps the big hero).
// index: section number shown before the kicker ("02 / …"); tabs: [label, href, current?] links under the masthead.
var CUR = { page: 'home' };
function autoCrumbs(p) {
  var r = CUR, parent = SECTION_OF[r.page], here = STATIC_PAGES[r.page];
  var label = here && here.title ? here.title : typeof p.title === 'string' ? p.title : p.kicker || '';
  var items = [{ label: 'Home', href: '#home' }];
  if (parent && STATIC_PAGES[parent]) items.push({ label: STATIC_PAGES[parent].title, href: '#' + parent });
  items.push({ label: label });
  return items;
}
function PageHead(p) {
  var crumbs = p.crumbs || (p.noCrumbs ? null : autoCrumbs(p));
  var plain = typeof p.title === 'string' && !p.emphasis;
  var ends = plain && /[.?!…]$/.test(p.title);
  var long = plain ? p.title.length > 22 : true;
  return h('header', { className: cx('phead', 'phead--compact', p.tone && 'phead--' + p.tone, p.toneClass, !p.tone && 'phead--band') }, h(Wrap, null,
    crumbs && h(S.Breadcrumbs, { items: crumbs }),
    p.kicker && h('p', { className: 'sib-meta phead__kicker' }, p.index && h('span', { className: 'phead__index' }, p.index + ' / '), p.kicker),
    h('div', { className: cx('phead__row', !(p.aside || p.intro) && 'phead__row--solo') },
      h('div', { className: 'phead__main' },
        p.art && h('span', { className: 'phead__art', 'aria-hidden': 'true' }, h('img', { src: p.art, alt: '', width: 480, height: 480 })),
        h('h1', { className: cx('phead__title', p.serif && 'is-serif', long && 'is-long') }, p.title, p.emphasis && ' ', p.emphasis && h('em', null, p.emphasis), plain && !ends && !p.serif && h('span', { className: 'phead__dot', 'aria-hidden': 'true' }, '.'))),
      (p.intro || p.aside) && h('div', { className: 'phead__side' },
        p.intro && h('p', { className: 'phead__intro' }, p.intro),
        p.aside && h('div', { className: 'phead__aside' }, p.aside)))),
    p.tabs && h('nav', { className: 'phead__tabs', 'aria-label': p.tabsLabel || 'Sections' }, h(Wrap, null, h('ul', null, p.tabs.map(function (t) {
      return h('li', { key: t[1] }, h('a', { href: t[1], 'aria-current': t[2] ? 'page' : undefined }, t[0]));
    })))));
}
function SampleNote() { return h('p', { className: 'samplenote sib-meta' }, h('span', { className: 'samplenote__dot', 'aria-hidden': 'true' }), 'Prototype · items marked Sample are illustrative; everything else is real SIB° content'); }
function TopicChips(p) { return h('ul', { className: 'chips', 'aria-label': p.label || 'Topics' }, p.ids.map(function (id) { return h('li', { key: id }, h(S.Tag, { href: '#topic-' + id }, T[id].label)); })); }

/* ---------------- Issue map with panel ---------------- */
function Legend() {
  return h('div', { className: 'legend' }, h('ul', { className: 'legend__list', 'aria-label': 'Map key' },
    CLUSTERS.map(function (c) { return h('li', { key: c[0] }, h('span', { className: 'legend__sw tone-' + c[0], 'aria-hidden': 'true' }), c[1]); }),
    h('li', null, h('span', { className: 'legend__sw is-sel', 'aria-hidden': 'true' }), 'Selected'), h('li', null, h('span', { className: 'legend__line', 'aria-hidden': 'true' }), 'Tagged link')),
    h('p', { className: 'legend__tag sib-meta' }, 'Links = topics tagged together on a publication'));
}
function SelectedPanel(p) {
  var t = p.id && T[p.id];
  if (!t) return h('div', { className: 'mappanel is-empty' }, h('p', { className: 'sib-meta' }, 'No issue selected'), h('p', { className: 'mappanel__hint' }, 'Select an issue on the map, or use Tab and the arrow keys, to see the issues it connects to and the publications behind those links.'));
  var near = linked(t.id), pubs = pubsFor(t.id).slice(0, p.max || 3);
  return h('div', { className: 'mappanel', role: 'region', 'aria-label': 'Selected issue: ' + t.label },
    h('div', { className: 'mappanel__top' }, h('p', { className: 'sib-meta' }, 'Selected · ' + t.n), h('p', { className: 'sib-meta' }, COUNT[t.id] + (COUNT[t.id] === 1 ? ' publication' : ' publications'))),
    h('p', { className: 'mappanel__name' }, h(S.Icon, { name: t.icon, size: 28 }), t.label),
    near.length > 0 && h('div', null, h('p', { className: 'sib-meta mappanel__label' }, 'Linked by editors (' + near.length + ')'),
      h('div', { className: 'mappanel__chips' }, near.map(function (id) { return h('button', { key: id, type: 'button', className: 'sib-chip', onClick: function () { p.onSelect(id); } }, '↔ ' + T[id].label); }))),
    h('div', null, h('p', { className: 'sib-meta mappanel__label' }, 'Relevant reading'),
      pubs.length === 0 ? h('p', { className: 'mappanel__hint' }, 'Nothing published on this topic yet.') : h('ul', { className: 'mappanel__list' }, pubs.map(function (x) { return h('li', { key: x.id }, h('a', { href: linkTo(x), 'data-cursor': 'read' }, h('span', { className: 'sib-meta' }, KIND[x.kind]), h('span', { className: 'mappanel__title' }, x.title))); }))),
    h(S.Button, { href: '#topic-' + t.id, variant: p.tone === 'inverse' ? 'band' : 'primary', iconEnd: 'arrow-right', className: 'mappanel__cta' }, 'Explore ' + t.label));
}

/* ---------------- Pages ---------------- */
function Home() {
  var _u = useState('healthcare'), uniSel = _u[0], setUniSel = _u[1];
  return h(F, null,
    // A — The Issue Universe (src/components/hero)
    h(HomeHero, { showCompetition: !HELD['essay-competition-2026'],
      eyebrow: h(F, null, h('span', { className: 'ringnum' }, h(Scramble, { text: '01', hidden: true, delay: 700 })), h(Scramble, { text: 'The Issue Universe', delay: 700 })),
      headline: h(DropText, { lines: ['Social issues don’t', 'exist in isolation'], after: h('span', { className: 'hh__dot' }, '.') }) }),
    h(S.Ticker, { tone: 'acid', items: [{ label: 'New: End of Wonder: A new era of intellectual stagnation', isNew: true, href: '#article-end-of-wonder' }, { label: 'Founding Ambassador Programme: applications open on a rolling basis', href: '#ambassadors' }, !HELD['essay-competition-2026'] && { label: 'Essay competition 2026: Across Borders, Unequal Futures', href: '#essay-competition-2026' }, { label: 'Start a SIB° chapter: apply by 31 December 2026', href: '#chapters-start' }, { label: 'The Things We Don’t Pause On', href: '#article-things-we-dont-pause-on' }, { label: 'Coming soon: SIB Research, The Bubble Podcast, The SIB Review', href: '#our-work' }, { label: 'Subscribe on Substack', href: SUBSTACK }].filter(Boolean) }),
    h(MemberBand),

    // B — What we're noticing (from published pieces)
    h(Section, { id: 'notice' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '02', hidden: true }), id: 'notice-h', title: 'What we’re', emphasis: 'noticing', action: { label: 'All publications', href: '#publications' } })),
      h('div', { className: 'board' },
        h('div', { className: 'board__feature' }, card(PB['things-we-dont-pause-on'], { size: 'feature', standfirst: true, ratio: '1 / 1', image: { shape: 'circle' } })),
        h('article', { className: 'board__finding' }, h('div', { className: 'board__row sib-meta' }, h('span', null, 'Research finding'), h('span', { className: 'soon__tag' }, 'Coming soon')),
          h('p', { className: 'board__obstext' }, 'SIB Research briefs will put one finding here each month, with its source, method and limits.'), h('a', { href: '#research', className: 'board__more' }, 'About SIB Research →')),
        h('a', { href: '#bigq', className: 'board__question', 'data-cursor': 'explore' }, h('span', { className: 'sib-meta' }, 'The Big Question'), h('span', { className: 'board__q' }, 'Who decides what counts as a “social issue”?'), h('span', { className: 'sib-meta' }, 'Coming soon →')),
        h('div', { className: 'board__quote' }, h(S.PullQuote, { tone: 'dialogues', cite: '— Harman and Mei Tong, The Things We Don’t Pause On' }, 'Your attention remains one of the few resources you control.')),
        h('article', { className: 'board__pod' }, h('p', { className: 'sib-meta' }, 'The Bubble Podcast · coming soon'), h('p', null, 'Audio-first conversations, planned for Spotify and YouTube.'), h('a', { href: '#podcast', className: 'board__more' }, 'About the podcast →')),
        h('article', { className: 'board__obs' }, h('p', { className: 'sib-meta' }, 'Observation'), h('p', { className: 'board__obstext' }, 'Our first five pieces touch ', h('mark', null, String(TOPICS.filter(function (t) { return COUNT[t.id] > 0; }).length) + ' of 16'), ' topics on the Issue Universe.'), h('p', { className: 'sib-meta' }, 'Filed by the editors')),
        h('figure', { className: 'board__photo' }, h(S.ImagePlaceholder, Object.assign({ ratio: '3 / 2', tone: 'blue', src: '/img/notice-photo-1536.webp', srcSet: '/img/notice-photo-800.webp 800w, img/notice-photo-1536.webp 1536w', sizes: '(min-width: 1280px) 56vw, 100vw', focus: '50% 60%', alt: 'Illustration: three young people seen from behind share one phone on a bench at a void deck, in Blue duotone.' }, artFor('section-noticing', '3 / 2', '(min-width: 1280px) 56vw, 100vw'))), h('figcaption', { className: 'sib-meta' }, 'Illustration: SIB°')))),

    // C — The latest
    h(Section, { id: 'latest', className: 'sec--tight' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '03', hidden: true }), id: 'latest-h', title: 'The latest', action: { label: 'Archive', href: '#publications' } })),
      h('div', { className: 'latest' },
        h('div', { className: 'latest__lead' }, card(PB['spirituality'], { size: 'l', standfirst: true, ratio: '16 / 9' })),
        h('div', { className: 'latest__side' }, [PB['things-we-dont-pause-on'], PB['women-for-women'], PB['solving-procrastination'], PB['grammar-of-power']].map(function (p) { return card(p, { size: 's', ratio: '1 / 1', image: { position: 'side' } }); })))),

    // D — The Issue Universe
    h('section', { className: 'sec universe', 'aria-labelledby': 'uni-h' }, h(Wrap, null,
      h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '04', hidden: true }), id: 'uni-h', title: 'The Issue', emphasis: 'Universe', action: { label: 'All topics', href: '#topics' } })),
      h('p', { className: 'universe__intro' }, 'Every ring is a topic. A line appears only where editors have tagged a publication with both topics. Select one to see what it touches.'),
      h('div', { className: 'universe__grid' },
        h('div', { className: 'universe__map' }, h(Legend, null), h(S.IssueMap, { issues: ALL_MAP, links: LINKS, selected: uniSel, onSelect: setUniSel, label: 'The Issue Universe: all 16 topics. Arrow keys move; Enter selects; Escape clears.' })),
        h(SelectedPanel, { id: uniSel, onSelect: setUniSel, max: 4 })),
      h('details', { className: 'universe__list' }, h('summary', null, 'Show the map as a list'),
        h('ul', null, TOPICS.map(function (t) { return h('li', { key: t.id }, h('a', { href: '#topic-' + t.id }, t.label), ' — linked to ', linked(t.id).map(function (id) { return T[id].label; }).join(', ') || 'no tagged links yet'); }))))),

    // E — The Big Question (format preview)
    h('section', { className: 'sib-band bigq-band', id: 'bigq' }, h(Wrap, null,
      h(Reveal, { kind: 'bubble' }, h(S.BigQuestion, { art: artFor('big-question', '16 / 9', '(min-width: 1024px) 40vw, 90vw'), kicker: 'The Big Question · coming soon', question: 'Who decides what counts as a “social issue”?', intro: 'A recurring feature: one question, several positions in their holders’ own terms, each attributed to its sources when published. The first edition will explore these four.',
        viewpoints: [{ label: 'Lived experience first', summary: 'An issue is social when the people living it say it is, whether or not it is measured yet.' }, { label: 'Evidence first', summary: 'An issue becomes social when data shows a pattern beyond individual choice.' }, { label: 'Rights first', summary: 'An issue is social when it touches rights a society has already agreed to protect.' }, { label: 'Attention first', summary: 'In practice, media and politics decide by choosing what to cover and fund.' }],
        related: [{ label: 'The Things We Don’t Pause On', href: '#article-things-we-dont-pause-on' }, { label: 'The Grammar of Power', href: '#article-grammar-of-power' }, { label: 'Editorial standards', href: '#standards' }] })))),

    // F — SIB Research (preview)
    h(Section, { id: 'research-home', className: 'sec--tight-b' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '05', hidden: true }), id: 'research-home-h', title: 'SIB', emphasis: 'Research', action: { label: 'About research', href: '#research' } })),
      h('div', { className: 'soongrid' }, RESEARCH_FORMATS.map(function (f, i) { var a = artFor(['research-briefs', 'data-notes', 'explainers'][i], '4 / 3', '(min-width: 900px) 30vw, 90vw'); return h(Soon, { key: f[0], img: a ? a.src : f[2], imgSet: a && a.srcSet, imgSizes: a && a.sizes, imgFocus: a && a.focus, title: f[0], body: f[1] }); }))),

    // G — The Bubble Podcast (preview)
    h('section', { className: 'sec podband sec--tight-t', 'aria-labelledby': 'pod-h' }, h(Wrap, null,
      h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '06', hidden: true }), id: 'pod-h', title: 'The Bubble', emphasis: 'Podcast', action: { label: 'About the podcast', href: '#podcast' } })),
      h(Soon, { className: 'soon--wide soon--band', img: (artFor('podcast', 1, '(min-width: 900px) 33vw, 90vw') || { src: '/img/ep-00-800.webp' }).src, title: 'The Bubble Podcast', body: PODCAST_BLURB, cta: ['Help make the podcast', '#get-involved'] }))),

    // H — The SIB Review (preview)
    h(Section, { id: 'review-home', className: 'sec--tight-b' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '07', hidden: true }), id: 'review-home-h', title: 'The SIB', emphasis: 'Review', action: { label: 'About the Review', href: '#review' } })),
      h(Soon, { className: 'soon--wide soon--cover', art: h(ReviewCover, { no: '00', title: 'First issue in planning', art: true }), title: 'The SIB Review', body: REVIEW_BLURB, cta: ['Contribute to the first issue', '#get-involved'] })),

    // I — From the community
    h(Section, { id: 'community', className: 'sec--tight-t' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { number: h(Scramble, { text: '08', hidden: true }), id: 'community-h', title: 'From the', emphasis: 'community', action: { label: 'Contributors', href: '#contributors' } })),
      h('div', { className: 'community' },
        h('div', { className: 'community__people' }, PEOPLE.slice(0, 3).map(function (p) { return h(AuthorCardP, { key: p.id, name: pname(p), role: p.role, bio: p.bio, href: personHref(p.id), topics: p.topics.map(function (t) { return T[t].label; }) }); })),
        h('div', { className: 'community__events' }, h('p', { className: 'sib-meta' }, 'Join us'),
          h('a', { className: 'compteaser', href: '#ambassadors' }, h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Founding Ambassador Programme'), h('span', { className: 'compteaser__sub' }, 'Applications open on a rolling basis'), h('span', { className: 'compteaser__go' }, 'Read more →')),
          h('a', { className: 'compteaser', href: '#get-involved' }, h('span', { className: 'compteaser__tag' }, 'Volunteer'), h('span', { className: 'compteaser__title' }, 'Volunteer with SIB°'), h('span', { className: 'compteaser__sub' }, 'Flexible, remote roles, from a few hours a month'), h('span', { className: 'compteaser__go' }, 'See the roles →'))),
        h('div', { className: 'community__call' }, h('p', { className: 'sib-meta' }, 'Write for us'), h('p', { className: 'community__calltitle' }, 'Pitch an essay, article or curation'), h('p', null, 'You don’t need prior knowledge or the “right” vocabulary. Curiosity and care matter more.'), h(S.Button, { href: 'mailto:' + CONTACT.submissions + '?subject=' + encodeURIComponent('Pitch for SIB°'), variant: 'secondary', iconEnd: 'arrow-right' }, 'Email a pitch')))),

    // J — Get involved
    h(PartnerStrip),
    h(GetInvolvedBand, { ring: true }));
}

function ReviewCover(p) {
  var sup = artFor('review-' + p.no, 2 / 3, '(min-width: 768px) 34vw, 90vw');
  if (sup) {
    var wide = sup.shape !== '3x4';
    return h('div', { className: cx('cover has-art is-supplied', wide && 'is-landscape'), role: 'img', 'aria-label': 'The SIB Review, Issue ' + p.no + ': ' + p.title + '. ' + (sup.alt || 'Cover illustration.') },
      h('img', { src: sup.src, srcSet: sup.srcSet, sizes: sup.sizes, alt: '', loading: 'lazy', decoding: 'async' }),
      h('span', { className: 'cover__band' }, h('span', { className: 'cover__mast' }, 'The SIB Review'), h('span', { className: 'cover__no' }, 'No. ' + p.no)),
      h('span', { className: 'cover__label' }, h('span', { className: 'cover__title' }, p.title), h('span', { className: 'cover__foot' }, 'Issue ' + p.no + (p.note ? ' · ' + p.note : '') + ' · Coming soon')));
  }
  if (p.art) {
    var b = '/img/review-cover-' + p.no;
    return h('div', { className: 'cover has-art', role: 'img', 'aria-label': 'The SIB Review, Issue ' + p.no + ': ' + p.title + '. Cover illustration.' },
      h('img', { src: b + '-1024.webp', srcSet: b + '-560.webp 560w, ' + b + '-1024.webp 1024w', sizes: '(min-width: 768px) 34vw, 90vw', alt: '', loading: 'lazy', decoding: 'async' }),
      h('span', { className: 'cover__band' }, h('span', { className: 'cover__mast' }, 'The SIB Review'), h('span', { className: 'cover__no' }, 'No. ' + p.no)),
      h('span', { className: 'cover__label' }, h('span', { className: 'cover__title' }, p.title), h('span', { className: 'cover__foot' }, 'Issue ' + p.no + (p.note ? ' · ' + p.note : '') + ' · Coming soon')));
  }
  return h('div', { className: 'cover', role: 'img', 'aria-label': 'The SIB Review, Issue ' + p.no + ' cover (sample)' },
    h('span', { className: 'cover__mast' }, 'The SIB Review'), h('span', { className: 'cover__no' }, p.no),
    h('span', { className: 'cover__r1', 'aria-hidden': 'true' }), h('span', { className: 'cover__r2', 'aria-hidden': 'true' }), h('span', { className: 'cover__r3', 'aria-hidden': 'true' }),
    h('span', { className: 'cover__title' }, p.title), h('span', { className: 'cover__foot' }, 'Issue ' + p.no + ' · Sample'));
}

// A prominent call to join, shown on the homepage under the ticker.
function MemberBand() {
  return h('section', { className: 'memberband', 'aria-labelledby': 'member-h' }, h(Wrap, null,
    h('div', { className: 'memberband__grid' },
      h('div', null,
        h('p', { className: 'sib-meta memberband__kicker' }, 'Join us · open all year'),
        h('h2', { id: 'member-h', className: 'memberband__title' }, 'Be a ', h('mark', null, 'SIB° member'), '.'),
        h('p', { className: 'memberband__sub' }, 'Write, design, research, interview or organise with a youth-led team across four departments. Remote, from a few hours a month. No experience needed.')),
      h('div', { className: 'memberband__ctas' },
        h(S.Button, { href: VOLUNTEER_FORM, size: 'l', variant: 'band', iconEnd: 'arrow-up-right', className: 'memberband__go', target: '_blank', rel: 'noopener noreferrer' }, 'Sign up to volunteer'),
        h('a', { href: '#get-involved', className: 'memberband__alt' }, 'All the ways to join: leadership, ambassadors, chapters →')))));
}
function GetInvolvedBand(p) {
  p = p || {};
  return h('section', { className: 'sib-band sib-band--red joinband', 'aria-labelledby': 'join-h' }, h(Wrap, null,
    h('div', { className: 'joinband__grid' },
      h('h2', { id: 'join-h', className: 'joinband__title' }, 'The bubble is bigger with ', p.ring ? h(RingWord, null, 'you') : 'you', ' in it.'),
      h('div', { className: 'joinband__routes' },
        [['Join', 'Be a SIB° member: sign up to volunteer.', VOLUNTEER_FORM], ['Collaborate', 'Propose a project with SIB°.', COLLAB_FORM], ['Subscribe', 'New pieces from SIB° on Substack.', SUBSTACK], ['Lead', 'Apply for a Director or Lead role.', LEADERSHIP_FORM]].map(function (r, i) {
          var ext = /^https?:/.test(r[2]);
          return h('a', { key: r[0], href: r[2], className: 'route', target: ext ? '_blank' : undefined, rel: ext ? 'noopener noreferrer' : undefined }, h('span', { className: 'route__n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')), h('span', { className: 'route__body' }, h('span', { className: 'route__t' }, r[0]), h('span', { className: 'route__d' }, r[1])), h(S.Icon, { name: 'arrow-right', size: 24 }));
        })))));
}

/* --- Archive pages --- */
function Archive(p) {
  var base = p.items || PUBS;
  var _t = useState(p.defaultTopics || []), topics = _t[0], setTopics = _t[1];
  var _k = useState(p.kind || 'all'), kind = _k[0], setKind = _k[1];
  var _s = useState('new'), sort = _s[0], setSort = _s[1];
  var _pg = useState(1), page = _pg[0], setPage = _pg[1];
  var items = base.filter(function (x) { return (kind === 'all' || x.kind === kind) && (topics.length === 0 || topics.some(function (t) { return x.topics.indexOf(t) > -1; })); });
  if (sort === 'old') items = items.slice().reverse();
  if (sort === 'az') items = items.slice().sort(function (a, b) { return a.title.localeCompare(b.title); });
  if (sort === 'short') items = items.slice().sort(function (a, b) { return a.mins - b.mins; });
  var per = p.layout === 'index' ? 20 : 9, pages = Math.max(1, Math.ceil(items.length / per)), shown = items.slice((page - 1) * per, page * per);
  return h(F, null,
    h('div', { className: 'filters' },
      !p.kind && h('div', { className: 'filters__kinds', role: 'group', 'aria-label': 'Publication' }, [['all', 'Everything'], ['research', 'Research'], ['perspectives', 'Perspectives'], ['dialogue', 'Dialogues'], ['podcast', 'Podcast'], ['review', 'The SIB Review']].map(function (k) {
        return h('button', { key: k[0], type: 'button', className: 'sib-chip', 'aria-pressed': kind === k[0], onClick: function () { setKind(k[0]); setPage(1); } }, k[1]);
      })),
      h('div', { className: 'filters__row' },
        h(S.TopicFilter, { topics: TOPICS.map(function (t) { return { id: t.id, label: t.label }; }), multiple: true, value: topics, onChange: function (v) { setTopics(v); setPage(1); }, label: 'Filter by topic' }),
        h('div', { className: 'filters__sort' }, h(S.Dropdown, { label: 'Sort', value: sort, onChange: setSort, items: [{ id: 'new', label: 'Newest first' }, { id: 'old', label: 'Oldest first' }, { id: 'short', label: 'Shortest read' }, { id: 'az', label: 'A–Z' }] }))),
      h('p', { className: 'sib-meta filters__count', 'aria-live': 'polite' }, items.length + (items.length === 1 ? ' publication' : ' publications'))),
    shown.length === 0 ? (kind !== 'all' && !HAS(kind) && !topics.length ? h(S.EmptyState, { title: 'Coming soon.', body: KIND[kind] + ' is a format SIB° is preparing. Nothing is published here yet.', action: { label: 'Help make it', href: '#get-involved' } }) : h(S.EmptyState, { action: { label: 'Clear filters', onClick: function () { setTopics([]); setKind(p.kind || 'all'); } } }))
      : p.layout === 'index' ? h('ol', { className: 'idx' }, shown.map(IndexRow))
      : h('div', { className: cx('archive', p.layout && 'archive--' + p.layout) }, shown.map(function (x, i) { return card(x, { standfirst: true, ratio: p.ratio || (i === 0 && !p.layout ? '16 / 9' : '4 / 5'), size: i === 0 && !p.layout ? 'l' : 'm', className: i === 0 && !p.layout ? 'archive__lead' : undefined }); })),
    pages > 1 && h(S.Pagination, { page: page, pages: pages, onChange: setPage }));
}


/* ---------------- 03 · page compositions ---------------- */
function byDate(list) { return list.slice().sort(function (a, b) { return (b.iso || '').localeCompare(a.iso || ''); }); }
function metaLine(x) { return [authorNames(x), x.date, x.mins ? x.mins + (x.kind === 'podcast' ? ' min listen' : ' min read') : ''].filter(Boolean).join(' · '); }
// One row in a compact publication index: date, format, title, byline on one line.
function IndexRow(x) {
  return h('li', { key: x.id, className: 'idx__row' }, h('a', { href: linkTo(x), className: 'idx__link', 'data-cursor': 'read' },
    h('span', { className: 'idx__date' }, x.date || ''),
    h('span', { className: 'idx__kind' }, KIND[x.kind]),
    h('span', { className: 'idx__title' }, x.title),
    h('span', { className: 'idx__by' }, [authorNames(x), x.mins ? x.mins + ' min' : ''].filter(Boolean).join(' · '))));
}
// Newspaper front: one lead story, two secondary stories.
function FrontPage() {
  var all = byDate(PUBS), lead = all[0], second = all.slice(1, 3);
  if (!lead) return h(S.EmptyState, { title: 'Nothing published yet.', body: 'The first SIB° pieces will appear here.' });
  return h('div', { className: 'front' },
    h('div', { className: 'front__lead' }, h('p', { className: 'front__label' }, 'Lead story'), card(lead, { standfirst: true, ratio: '3 / 2', size: 'l', level: 2 })),
    h('div', { className: 'front__side' }, second.map(function (x, i) {
      return h('article', { key: x.id, className: 'front__second front__second--' + i },
        h('p', { className: 'front__kicker' }, KIND[x.kind] + ' · ' + T[x.topics[0]].label),
        h('h3', { className: 'front__title' }, h('a', { href: linkTo(x), 'data-cursor': 'read' }, x.title)),
        x.standfirst && h('p', { className: 'front__stand' }, x.standfirst),
        h('p', { className: 'front__meta' }, metaLine(x)));
    })));
}
// Two essays that share a topic, read side by side.
function sidePair() {
  // Skip the lead essay so the pair adds something new.
  var es = byDate(PUBS.filter(function (x) { return x.kind === 'perspectives'; })).slice(1);
  for (var i = 0; i < es.length; i++) for (var j = i + 1; j < es.length; j++) {
    var shared = es[i].topics.filter(function (t) { return es[j].topics.indexOf(t) > -1; });
    if (shared.length) return { a: es[i], b: es[j], topic: shared[0] };
  }
  return es.length > 1 ? { a: es[0], b: es[1], topic: null } : null;
}
function EssayColumn(p) {
  var x = p.item, who = authorsOf(x)[0];
  return h('article', { className: 'cmp__col cmp__col--' + p.side },
    h('p', { className: 'cmp__label' }, 'Perspective · ' + (T[x.topics[0]] ? T[x.topics[0]].label : '')),
    h('h3', { className: 'cmp__title' }, h('a', { href: linkTo(x), 'data-cursor': 'read' }, x.title)),
    x.standfirst && h('p', { className: 'cmp__stand' }, x.standfirst),
    who && h('div', { className: 'cmp__who' }, h(Avatar, { name: who.name, size: 40, className: 'cmp__init' }), h('span', null, h('a', { href: personHref(who.id) }, who.name), h('span', { className: 'cmp__role' }, who.role))),
    h('p', { className: 'cmp__meta' }, [x.date, x.mins ? x.mins + ' min read' : ''].filter(Boolean).join(' · ')));
}
function Publications() {
  return h(F, null, h(PageHead, { index: '01', kicker: 'The editorial desk · ' + PUBS.length + (PUBS.length === 1 ? ' piece' : ' pieces'), title: 'Publications', intro: 'Research, essays, conversations, a magazine and a podcast. Five ways of looking at the same connected world.',
    tabsLabel: 'Publication formats', tabs: [['All', '#publications', true], ['Perspectives', '#perspectives'], ['Research', '#research'], ['Dialogues', '#dialogues'], ['The SIB Review', '#review'], ['The Bubble Podcast', '#podcast']] }),
    h(Section, { className: 'sec--tight' }, h(FrontPage, null)),
    h(Section, { id: 'index', className: 'sec--tight' }, h(S.SectionHeader, { number: '02', title: 'The index', id: 'index-h' }), h(Archive, { layout: 'index' })));
}
function ResearchPage() {
  var items = byDate(PUBS.filter(function (x) { return x.kind === 'research'; }));
  return h(F, null, h(PageHead, { index: '04', kicker: 'SIB Research · repository', title: 'Research', intro: 'Structured, evidence-led briefs and explainers. Every finding carries its source, its method and its limits.', tone: 'research' }),
    h(Section, { className: 'sec--tight' }, h('div', { className: 'repo' },
      h('aside', { className: 'repo__side', 'aria-label': 'Browse the repository' },
        h('p', { className: 'repo__h' }, 'Formats'),
        h('ul', { className: 'repo__facets' }, RESEARCH_FORMATS.map(function (f) { return h('li', { key: f[0] }, h('span', null, f[0]), h('span', { className: 'repo__n' }, items.filter(function (x) { return x.format === f[0]; }).length)); })),
        h('p', { className: 'repo__h' }, 'Topics'),
        h(TopicChips, { ids: TOPICS.map(function (t) { return t.id; }).slice(0, 16), label: 'Research topics' })),
      h('div', { className: 'repo__main' },
        h('p', { className: 'repo__count sib-meta', 'aria-live': 'polite' }, items.length + (items.length === 1 ? ' entry' : ' entries')),
        items.length ? h('ol', { className: 'repo__list' }, items.map(function (x) {
          return h('li', { key: x.id, className: 'repo__entry' },
            h('p', { className: 'repo__meta' }, [x.format || 'Research brief', x.date].filter(Boolean).join(' · ')),
            h('h2', { className: 'repo__title' }, h('a', { href: linkTo(x) }, x.title)),
            x.standfirst && h('p', { className: 'repo__abstract' }, x.standfirst),
            h('p', { className: 'repo__by' }, authorNames(x)));
        })) : h(S.EmptyState, { title: 'No research published yet.', body: 'SIB Research is in preparation. Published briefs will be listed here with their abstract, method, date and a ready-made citation.', action: { label: 'Join as a researcher', href: '#get-involved' } }),
        h('div', { className: 'repo__spec' },
          h('p', { className: 'repo__h' }, 'Every entry will carry'),
          h('ul', null, ['An abstract of the question and finding', 'A methodology label and the sources used', 'Publication and update dates', 'Topic tags that link to the Issue Universe', 'A citation you can copy'].map(function (t) { return h('li', { key: t }, t); }))),
        h('div', { className: 'repo__formats' }, RESEARCH_FORMATS.map(function (f) { return h('div', { key: f[0], className: 'repo__format' }, h('h3', null, f[0]), h('p', null, f[1])); }))))));
}
function PerspectivesPage() {
  var es = byDate(PUBS.filter(function (x) { return x.kind === 'perspectives'; })), lead = es[0], pair = sidePair();
  var writers = []; es.forEach(function (x) { authorsOf(x).forEach(function (a) { if (writers.indexOf(a) < 0) writers.push(a); }); });
  return h(F, null, h(PageHead, { index: '02', kicker: 'SIB Perspectives · Essays', serif: true, title: h(F, null, 'Essays that start from a ', h('span', { style: { whiteSpace: 'nowrap' } }, h('span', { className: 'annot' }, 'person'), ','), ' not a position.'), intro: 'Longform reflections and arguments at the intersection of lived experience and structural critique.', tone: 'perspectives' }),
    lead && h(Section, { className: 'sec--tight' }, h('div', { className: 'leadbar' }, h('span', null, 'Lead essay'), h('span', null, metaLine(lead))), card(lead, { standfirst: true, ratio: '16 / 9', size: 'l', level: 2 })),
    pair && h(Section, { className: 'sec--tight' },
      h(S.SectionHeader, { number: '02', title: 'Side by side', emphasis: pair.topic ? 'on ' + T[pair.topic].label.toLowerCase() : undefined }),
      h('div', { className: 'cmp' }, h(EssayColumn, { item: pair.a, side: 'a' }), h('span', { className: 'cmp__vs', 'aria-hidden': 'true' }, '&'), h(EssayColumn, { item: pair.b, side: 'b' })),
      h('p', { className: 'cmp__note' }, h('strong', null, 'Opinion and evidence. '), 'Perspectives are first-person arguments. Each essay links the sources it relies on; for structured evidence, see ', h('a', { className: 'sib-link', href: '#research' }, 'SIB Research'), '.')),
    h(Section, { className: 'sec--tight' }, h(S.SectionHeader, { number: '03', title: 'All essays' }), h(Archive, { kind: 'perspectives', layout: 'essays', ratio: '4 / 5' })),
    writers.length > 0 && h(Section, { className: 'sec--tight' }, h(S.SectionHeader, { number: '04', title: 'The writers' }), h('div', { className: 'people3' }, writers.map(function (x) { return h(AuthorCardP, { key: x.id, name: pname(x), role: x.role, href: personHref(x.id) }); }))));
}
function DialoguesPage() {
  return h(F, null, h(PageHead, { kicker: 'SIB Dialogues', serif: true, title: 'Conversations across the bubble', intro: 'Interviews, roundtables and transcripts. We print the question as well as the answer.', tone: 'dialogues' }),
    h(Section, null, h('div', { className: 'soongrid' }, DIALOGUE_FORMATS.map(function (f) { var a = artFor(slugify(f[0]), '4 / 3', '(min-width: 900px) 30vw, 90vw'); return h(Soon, { key: f[0], img: a ? a.src : f[2], imgSet: a && a.srcSet, imgSizes: a && a.sizes, imgFocus: a && a.focus, title: f[0], body: f[1], level: 'h2' }); })),
      h('p', { className: 'soon__more' }, 'Know someone we should talk to? ', h('a', { className: 'sib-link', href: 'mailto:' + CONTACT.editorial + '?subject=' + encodeURIComponent('Dialogue idea') }, 'Suggest a conversation'), '.')));
}
function ReviewPage() {
  var issues = PUBS.filter(function (x) { return x.kind === 'review'; });
  return h(F, null, h(PageHead, { index: '06', kicker: 'The SIB Review · library', title: 'The SIB Review', intro: 'A curated digital magazine. Each issue takes one idea and follows it across every topic, with its own art direction.', tone: 'review' }),
    h('section', { className: 'shelf' }, h(Wrap, null,
      h('div', { className: 'shelf__head' }, h('p', { className: 'shelf__label' }, 'The library'), h('p', { className: 'shelf__count' }, issues.length ? issues.length + ' issues' : 'First issue in planning')),
      h('ol', { className: 'shelf__row' },
        h('li', { className: 'shelf__item' }, h(ReviewCover, { no: '00', title: 'First issue in planning', art: true }), h('p', { className: 'shelf__no' }, 'Issue 00'), h('p', { className: 'shelf__state' }, 'In planning')),
        h('li', { className: 'shelf__item shelf__item--next', 'aria-label': 'Future issues' }, h('div', { className: 'shelf__slot' }, h('span', null, 'Next issues appear here')))))),
    h(Section, { className: 'sec--tight' }, h('div', { className: 'issue' },
      h('div', { className: 'issue__main' }, h(S.SectionHeader, { number: '02', title: 'Issue 00', emphasis: 'in planning' }), h('p', { className: 'issue__abstract' }, REVIEW_BLURB + ' Essays, interviews, art and archives from contributors around the world.')),
      h('dl', { className: 'facts issue__facts' },
        h('dt', null, 'Contributors'), h('dd', null, 'To be announced with the issue'),
        h('dt', null, 'Read'), h('dd', null, 'Digital edition at launch'),
        h('dt', null, 'Download'), h('dd', null, 'PDF edition at launch')),
      h('div', { className: 'issue__cta' }, h(S.Button, { href: '#get-involved', iconEnd: 'arrow-right' }, 'Contribute to Issue 00')))));
}
function PodcastPage() {
  var eps = byDate(PUBS.filter(function (x) { return x.kind === 'podcast'; })), feat = eps[0];
  var bars = Array.from({ length: 48 }, function (_, i) { return 18 + Math.round(Math.abs(Math.sin(i * .55) * Math.cos(i * .23)) * 78); });
  return h(F, null, h(PageHead, { index: '05', kicker: 'The Bubble Podcast · studio', title: 'The Bubble Podcast', intro: 'Audio-first conversations about the issues that won’t stay in their lanes.' }),
    h('section', { className: 'studio' }, h(Wrap, null,
      (function () { var pc = artFor('podcast', 1, '(min-width: 900px) 30vw, 90vw'); return pc && h('figure', { className: 'studio__cover' }, h('img', { src: pc.src, srcSet: pc.srcSet, sizes: pc.sizes, alt: pc.alt, width: 1200, height: 1200, decoding: 'async' })); })(),
      h('div', { className: 'studio__deck' },
        h('p', { className: 'studio__label' }, feat ? 'Featured episode' : 'Episode 00 · in planning'),
        h('h2', { className: 'studio__title' }, feat ? feat.title : 'The first episode is being recorded'),
        h('div', { className: 'player', role: 'group', 'aria-label': 'Audio player' },
          h('button', { type: 'button', className: 'player__play', disabled: !feat, 'aria-label': feat ? 'Play' : 'Play (no audio yet)' }, h('svg', { viewBox: '0 0 24 24', width: 28, height: 28, 'aria-hidden': 'true' }, h('path', { d: 'M8 5v14l11-7z', fill: 'currentColor' }))),
          h('div', { className: 'player__wave', 'aria-hidden': 'true' }, bars.map(function (b, i) { return h('i', { key: i, style: { height: b + '%' } }); })),
          h('span', { className: 'player__time' }, feat && feat.mins ? '0:00 / ' + feat.mins + ':00' : '--:--')),
        h('p', { className: 'studio__note' }, feat ? metaLine(feat) : PODCAST_BLURB + ' Every episode will come with a full transcript.')))),
    h(Section, { className: 'sec--tight' }, h('div', { className: 'studio__grid' },
      h('div', null, h(S.SectionHeader, { number: '02', title: 'Episode index' }),
        eps.length ? h('ol', { className: 'idx' }, eps.map(IndexRow)) : h(S.EmptyState, { title: 'No episodes yet.', body: 'Episodes will be listed here with their guests, length, transcript and the research behind them.', action: { label: 'Host or produce with us', href: '#get-involved' } })),
      h('aside', { className: 'studio__side' },
        h('p', { className: 'repo__h' }, 'With every episode'),
        h('ul', null, ['A full transcript', 'Show notes and sources', 'Links to related essays and research', 'Listen on Spotify and YouTube'].map(function (t) { return h('li', { key: t }, t); }))))));
}
function TopicsPage() {
  return h(F, null, h(PageHead, { index: '03', kicker: 'Topics · knowledge atlas', title: '16 issues, ', emphasis: 'one map', intro: 'Search the atlas, pick an issue and follow its connections to everything SIB° has published.' }),
    h('section', { className: 'atlas-sec sib-band' }, h(Wrap, null, h(TopicsAtlas, null))),
    h(Section, { className: 'sec--tight' }, h(S.SectionHeader, { number: '02', title: 'All topics' }), h('ol', { className: 'topicgrid' }, TOPICS.map(function (t) {
      return h('li', { key: t.id }, h('a', { href: '#topic-' + t.id, className: 'topictile tone-' + t.tone, 'data-cursor': 'explore' },
        h('span', { className: 'topictile__n' }, t.n), h('span', { className: 'topictile__art', 'aria-hidden': 'true' }, h('img', { src: (artFor('topic-' + t.id, 1, '240px') || { src: '/img/topic-' + t.id + '.webp' }).src, alt: '', loading: 'lazy', width: 480, height: 480 })), h(S.Icon, { name: t.icon, size: 32 }), h('span', { className: 'topictile__name' }, t.label), h('span', { className: 'sib-meta topictile__meta' }, (CLUSTERS.filter(function (c) { return c[0] === t.tone; })[0][1]) + ' · ' + COUNT[t.id] + (COUNT[t.id] === 1 ? ' piece · ' : ' pieces · ') + linked(t.id).length + (linked(t.id).length === 1 ? ' link' : ' links'))));
    }))));
}
function TopicDetail(p) {
  var t = T[p.id], items = pubsFor(t.id), near = linked(t.id);
  var ids = [t.id].concat(near), mini = layout(ids, LINKS, 1.4);
  var people = PEOPLE.filter(function (x) { return x.topics.indexOf(t.id) > -1; });
  return h(F, null,
    h(PageHead, { crumbs: [{ label: 'Home', href: '#home' }, { label: 'Topics', href: '#topics' }, { label: t.label }], kicker: 'Topic ' + t.n + ' of 16 · ' + CLUSTERS.filter(function (c) { return c[0] === t.tone; })[0][1] + ' cluster', title: t.label, tone: 'topic', toneClass: 'tone-' + t.tone, art: (artFor('topic-' + t.id, '16 / 9') || { src: '/img/topic-' + t.id + '.webp' }).src, intro: 'Everything SIB° has published on ' + t.label.toLowerCase() + ', and the issues it connects to.',
      aside: h('div', { className: 'topicmap' }, h(S.IssueMap, { issues: mini, links: LINKS, selected: t.id, onSelect: function (id) { if (id && id !== t.id) navigate('#topic-' + id); }, label: t.label + ' and its linked topics' })) }),
    h(Section, null,
      h('div', { className: 'topicmeta' }, h('p', { className: 'sib-meta' }, 'Connected topics (from tagged publications)'), near.length ? h(TopicChips, { ids: near }) : h('p', null, 'No tagged links yet.')),
      items.length ? h('div', { className: 'archive' }, items.map(function (x) { return card(x, { standfirst: true }); })) : h(S.EmptyState, { title: 'Nothing published on ' + t.label.toLowerCase() + ' yet.', body: 'Pieces tagged with this topic will appear here.', action: { label: 'Browse all publications', href: '#publications' } }),
      people.length > 0 && h('div', { className: 'topicpeople' }, h('h2', { className: 'subhead' }, 'Who writes about ' + t.label.toLowerCase()), h('div', { className: 'people3' }, people.map(function (x) { return h(AuthorCardP, { key: x.id, name: pname(x), role: x.role, href: personHref(x.id) }); })))));
}

/* --- Detail pages --- */
function Share(p) {
  var _c = useState(''), msg = _c[0], setMsg = _c[1];
  function copy() { var u = location.href; try { navigator.clipboard.writeText(u).then(function () { setMsg('Link copied'); }, function () { setMsg('Copy failed. Select the address bar to copy.'); }); } catch (e) { setMsg('Copy failed. Select the address bar to copy.'); } }
  return h('div', { className: 'share' },
    h(S.IconButton, { icon: 'link', label: 'Copy link', onClick: copy }),
    navigator.share && h(S.IconButton, { icon: 'share', label: 'Share', onClick: function () { navigator.share({ title: document.title, url: location.href }).catch(function () { }); } }),
    h('span', { className: 'sib-meta', role: 'status' }, msg));
}

function Article(p) {
  var a = PB[p.id], au = P[a.author];
  var isDialogue = a.kind === 'dialogue', isEpisode = p.episode;
  var related = PUBS.filter(function (x) { return x.id !== a.id && x.topics.some(function (t) { return a.topics.indexOf(t) > -1; }); }).slice(0, 3);
  var real = !!a.real, aus = authorsOf(a);
  var toc = a.body ? a.body.filter(function (x) { return x.h; }).map(function (x) { return [x.id, x.h]; }).concat(a.refs ? [['refs-h', 'References']] : a.res ? [['refs-h', 'Resources']] : []) : isDialogue ? [['on-language', 'On language'], ['on-family', 'On family'], ['on-belonging', 'On belonging']] : [['the-question', 'The question'], ['what-we-know', 'What we know'], ['what-it-costs', 'What it costs'], ['what-could-change', 'What could change']];
  var section = isEpisode ? { label: 'Podcast', href: '#podcast' } : { label: KIND[a.kind], href: a.kind === 'dialogue' ? '#dialogues' : a.kind === 'perspectives' ? '#perspectives' : '#publications' };
  return h('article', { className: cx('article', 'article--' + a.kind), id: 'article-body' },
    h(S.ReadingProgress, { target: '#article-body' }),
    h(Wrap, null,
      h('header', { className: 'article__head' },
        h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, section, { label: a.title }] }),
        h('div', { className: 'article__kicker' }, h(S.PublicationLabel, { pub: a.pub }), h(TopicChips, { ids: a.topics }), !real && h(S.Tag, null, 'Sample')),
        h('h1', { className: 'article__title' }, a.title),
        a.standfirst && h('p', { className: 'article__standfirst' }, a.standfirst),
        h('div', { className: 'byline' },
          real ? h('p', { className: 'byline__who byline__who--many' }, h('span', { className: 'byline__avs', 'aria-hidden': 'true' }, aus.map(function (x) { return h(Avatar, { key: x.id, name: x.name, size: 44, className: 'byline__av' }); })),
              h('span', null, h('span', { className: 'byline__name' }, aus.map(function (x, i) { return h(F, { key: x.id }, i ? (i === aus.length - 1 ? ' and ' : ', ') : '', h('a', { href: personHref(x.id) }, x.name)); })), h('span', { className: 'sib-meta' }, 'Perspectives' + (a.format ? ' · ' + a.format : ''))))
            : h('a', { className: 'byline__who', href: personHref(au.id) }, h(Avatar, { name: au.name, text: au.name.split(' ').pop(), size: 44, className: 'byline__av' }), h('span', null, h('span', { className: 'byline__name' }, au.name), h('span', { className: 'sib-meta' }, au.role))),
          h('p', { className: 'sib-meta byline__dates' }, h('span', null, 'Published ', h('time', { dateTime: real ? a.iso : undefined }, a.date)), !real && h('span', null, 'Updated ', h('time', null, '[Date]')), h('span', null, (isEpisode ? a.mins + ' min listen' : a.mins + ' min read'))),
          h(Share, null)),
        real && a.pdf && h('p', { className: 'article__pdf' }, h(S.Button, { variant: 'secondary', size: 's', icon: 'download', href: a.pdf, download: '', type: 'application/pdf' }, 'Download PDF'))),
      isEpisode ? h('div', { className: 'article__player' }, h(S.AudioPlayer, { kicker: 'The Bubble Podcast · Ep. ' + a.ep, art: epArt(a.id), title: a.title, duration: a.mins * 60, transcriptHref: '#transcript' }))
        : COVERS[a.id] ? h(S.ImageFigure, Object.assign({ ratio: '16 / 9', tone: a.img.tone, shape: a.kind === 'perspectives' && !ART[a.id] ? 'arch' : 'rect', eager: true, caption: real ? a.caption : 'Sample cover · concept illustration generated for layout, to be replaced by commissioned artwork.', credit: real ? 'Illustration: SIB°' : 'Illustration: [Artist] for SIB°', className: 'article__hero' }, coverImg(a.id, '16 / 9', '(min-width: 1280px) 1200px, 100vw')))
        : real ? h(S.ImageFigure, { ratio: '16 / 9', tone: a.img.tone, shape: a.kind === 'perspectives' ? 'arch' : 'rect', alt: '', label: 'SIB° ' + (a.format || 'Perspectives'), className: 'article__hero' })
        : h(S.ImageFigure, { ratio: '16 / 9', tone: a.img.tone, shape: a.kind === 'perspectives' ? 'arch' : 'rect', alt: 'Hero image placeholder for ' + a.title, label: '[Hero photograph · 16:9]', caption: '[Caption describing the image.]', credit: 'Photograph: [Name] for SIB°', className: 'article__hero' }),
      h('div', { className: 'article__grid' },
        toc.length ? h('nav', { className: 'toc', 'aria-label': 'On this page' }, h('p', { className: 'sib-meta' }, isEpisode ? 'Chapters' : 'On this page'), h('ol', null, toc.map(function (t) { return h('li', { key: t[0] }, h('a', { href: '#' + t[0] }, t[1])); }))) : h('div', { className: 'toc toc--empty', 'aria-hidden': 'true' }),
        h('div', { className: 'sib-prose article__body', id: isEpisode ? 'transcript' : undefined },
          a.body ? RealBody(a) : isDialogue ? DialogueBody() : EssayBody(a, isEpisode),
          real ? h(F, null, a.refs && h(References, { items: a.refs }), a.pdf && h('p', { className: 'article__pdf article__pdf--end' }, h(S.Button, { variant: 'secondary', icon: 'download', href: a.pdf, download: '', type: 'application/pdf' }, 'Download the PDF edition')), a.res && h(Resources, { groups: a.res }), h('p', { className: 'article__source sib-meta' }, a.source, a.note && h('span', { className: 'article__note' }, ' ' + a.note))) : h(F, null,
          h(S.Notice, { tone: 'info', word: 'Correction', title: 'Sample correction notice.' }, h('p', null, 'An earlier version of this piece gave the wrong [detail]. This was corrected on [date]. Read our ', h('a', { href: '#standards' }, 'corrections policy'), '.')),
          h(S.Footnotes, { items: ['[Author], [Title] ([Publisher], [Year]).', '[Dataset name], [table or page], [Year].', '[Interview with the author, date]. Quoted with permission.'] }),
          h('section', { className: 'refs', 'aria-labelledby': 'refs-h' }, h('h2', { id: 'refs-h', className: 'sib-footnotes__title' }, 'References'), h('ul', null, h('li', null, '[Reference 1, full citation]'), h('li', null, '[Reference 2, full citation]')))),
          real ? h('div', { className: 'article__author' }, h('p', { className: 'sib-meta' }, 'About the authors'), aus.map(function (x) { return h(AuthorCardP, { key: x.id, name: x.name, role: x.role, bio: x.bio, href: personHref(x.id), topics: x.topics.map(function (t) { return T[t].label; }) }); }))
          : h('div', { className: 'article__author' }, h('p', { className: 'sib-meta' }, 'About the ' + (isEpisode ? 'host' : 'author')), h(AuthorCardP, { name: pname(au), role: au.role, bio: au.bio, href: personHref(au.id), topics: au.topics.map(function (t) { return T[t].label; }) }))))),
    h('section', { className: 'sec related', 'aria-labelledby': 'rel-h' }, h(Wrap, null, h(S.SectionHeader, { id: 'rel-h', title: 'Connected', emphasis: 'reading' }), h('div', { className: 'archive archive--three' }, related.map(function (x) { return card(x, {}); })))),
    h('section', { className: 'sec', 'aria-label': 'Newsletter' }, h(Wrap, null, h('div', { className: cx('newsbox', ART['bubble-brief'] && 'has-art') }, (function () { var a = artFor('bubble-brief', '16 / 9', '(min-width: 900px) 360px, 90vw'); return a && h('figure', { className: 'newsbox__art' }, h('img', { src: a.src, srcSet: a.srcSet, sizes: a.sizes, alt: a.alt, loading: 'lazy', decoding: 'async', style: a.focus ? { objectPosition: a.focus } : undefined })); })(), h(S.NewsletterForm, { title: 'The Bubble Brief' })))));
}
// APA reference list: *text* is italic (titles, journals, volumes); URLs and DOIs become links.
function refParts(t) {
  var out = [], re = /(\*[^*]+\*|https?:\/\/\S+)/g, last = 0, m, k = 0;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    var x = m[0];
    out.push(x[0] === '*' ? h('em', { key: k++ }, x.slice(1, -1)) : h('a', { key: k++, href: x, rel: 'noopener', target: '_blank' }, x));
    last = m.index + x.length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}
// Resource lists as the authors published them on Substack (not yet reformatted as APA).
function Resources(p) {
  return h('section', { className: 'refs refs--res', 'aria-labelledby': 'refs-h' }, h('h2', { id: 'refs-h', className: 'sib-footnotes__title' }, 'Resources'),
    p.groups.map(function (g, i) { return h(F, { key: i }, p.groups.length > 1 && h('h3', { className: 'refs__group sib-meta' }, g.title), h('ol', null, g.items.map(function (t, j) { return h('li', { key: j }, t); }))); }));
}
function References(p) {
  return h('section', { className: 'refs refs--apa', 'aria-labelledby': 'refs-h' }, h('h2', { id: 'refs-h', className: 'sib-footnotes__title' }, 'References'),
    h('ul', null, p.items.map(function (t, i) { return h('li', { key: i }, refParts(t)); })));
}
// Real essays render their own sections; the first paragraph is the lede.
function RealBody(a) {
  var out = [], first = true;
  a.body.forEach(function (sec) {
    if (sec.h) out.push(h('h2', { key: sec.id, id: sec.id }, sec.h));
    sec.p.forEach(function (t, i) {
      var k = sec.id + i;
      if (typeof t === 'string') { out.push(h('p', { key: k, className: first ? 'lede' : undefined }, t)); first = false; }
      else if (t.h3) out.push(h('h3', { key: k }, t.h3));
      else if (t.ul) out.push(h('ul', { key: k }, t.ul.map(function (x, j) { return h('li', { key: j }, x); })));
      else if (t.q) out.push(h('blockquote', { key: k, className: 'article__quote' }, h('p', null, '“' + t.q + '”'), t.cite && h('p', { className: 'sib-meta' }, '— ', h('cite', null, t.cite))));
      else if (t.sign) out.push(h('p', { key: k, className: 'article__sign' }, t.sign));
      else if (t.dl) out.push(h('dl', { key: k, className: 'article__glossary' }, t.dl.map(function (d, j) { return h(F, { key: j }, h('dt', null, d[0]), h('dd', null, d[1])); })));
      else if (t.table) out.push(h('figure', { key: k, className: 'prose-wide article__table', id: t.table.n.toLowerCase().replace(' ', '-') },
        h('figcaption', null, h('span', { className: 'article__fign' }, t.table.n), h('span', { className: 'article__figt' }, t.table.title)),
        h('div', { className: 'article__tablewrap', tabIndex: 0, role: 'region', 'aria-label': t.table.n + ': ' + t.table.title },
          h('table', null, h('thead', null, h('tr', null, t.table.head.map(function (c, j) { return h('th', { key: j, scope: 'col' }, c); }))),
            h('tbody', null, t.table.rows.map(function (r, j) { return h('tr', { key: j }, r.map(function (c, m) { return m === 0 ? h('th', { key: m, scope: 'row' }, c) : h('td', { key: m }, c); })); }))))));
      else if (t.fig) out.push(h('figure', { key: k, className: 'prose-wide article__fig', id: t.fig.id },
        h('figcaption', { className: 'article__figcap' }, h('span', { className: 'article__fign' }, t.fig.n), h('span', { className: 'article__figt' }, t.fig.title)),
        h('img', { src: t.fig.src, alt: t.fig.alt, width: t.fig.w, height: t.fig.h, loading: 'lazy', decoding: 'async' }),
        t.fig.note && h('p', { className: 'article__fignote' }, h('em', null, 'Note. '), t.fig.note)));
    });
  });
  return out;
}
function EssayBody(a, isEpisode) {
  return [
    h('p', { key: 'l', className: 'lede' }, 'This is sample body copy showing how a long-form ' + (isEpisode ? 'episode page and transcript' : KIND[a.kind] + ' piece') + ' reads on SIB°. It holds a 680px measure at 19px, and every claim carries a footnote to its source.'),
    h('h2', { key: 'h1', id: 'the-question' }, 'The question'),
    h('p', { key: 'p1' }, 'Start with the person and the problem in front of them. A good opening paragraph names a situation the reader recognises, then widens the frame to show the pattern it belongs to.', h(S.FootnoteRef, { n: 1 })),
    h('p', { key: 'p2' }, 'Links within the text use the brand’s link colour, like this ', h('a', { href: '#topic-' + a.topics[0] }, 'topic page on ' + T[a.topics[0]].label.toLowerCase()), ', and the underline thickens on hover.'),
    h('h2', { key: 'h2', id: 'what-we-know' }, 'What we know'),
    h('p', { key: 'p3' }, '[Evidence paragraph. State what the sources show and how strong the evidence is, and say plainly what remains uncertain.]', h(S.FootnoteRef, { n: 2 })),
    h('figure', { key: 'c', className: 'prose-wide' }, h(S.BarChart, { title: '[Measure] by [group] (sample)', sample: true, unit: '%', data: [{ label: '2022', value: 38 }, { label: '2023', value: 44 }, { label: '2024', value: 41 }, { label: '2025', value: 57 }, { label: '2026', value: 62 }], highlight: '2026', source: '[Dataset, year]', xLabel: 'Year', yLabel: 'Share' })),
    h(S.PullQuote, { key: 'q' }, 'The cost that never reaches a bill is still a cost. Somebody pays it, usually in time.'),
    h('h2', { key: 'h3', id: 'what-it-costs' }, 'What it costs'),
    h('p', { key: 'p4' }, '[Analysis paragraph connecting this issue to the others it touches: ' + a.topics.map(function (t) { return T[t].label.toLowerCase(); }).join(', ') + '. This is where the Issue Universe’s links come from: publications tagged with more than one topic.]'),
    h('h2', { key: 'h4', id: 'what-could-change' }, 'What could change'),
    h('p', { key: 'p5' }, '[Constructive close. What could be done, by whom, and what readers can look out for.]', h(S.FootnoteRef, { n: 3 }))
  ];
}
function DialogueBody() {
  var Q = function (who, txt, k) { return h('div', { key: k, className: 'turn' }, h('p', { className: 'turn__who sib-meta' }, who), h('p', { className: 'turn__say' }, txt)); };
  return [
    h('p', { key: 'i', className: 'lede' }, '[Introduction to the conversation: who is talking, where, and why now.] This transcript layout is sample content.'),
    h('h2', { key: 'a', id: 'on-language' }, 'On language'),
    Q('SIB°', 'What was the first word you remember losing?', 1), Q('[Guest]', '[Answer, lightly edited for clarity.]', 2),
    h(S.PullQuote, { key: 'q', tone: 'dialogues', cite: '— [Guest]' }, 'I didn’t lose a language. I lost the people I used to speak it with.'),
    h('h2', { key: 'b', id: 'on-family' }, 'On family'), Q('SIB°', '[Question]', 3), Q('[Guest]', '[Answer.]', 4), h('p', { key: 'f' }, '[Context paragraph with a source.]', h(S.FootnoteRef, { n: 1 })),
    h('h2', { key: 'c', id: 'on-belonging' }, 'On belonging'), Q('SIB°', '[Question]', 5), Q('[Guest]', '[Answer.]', 6), h('p', { key: 'g' }, '[Closing note.]', h(S.FootnoteRef, { n: 2 }), h(S.FootnoteRef, { n: 3 })),
    h(S.Gallery, { key: 'gal', images: [{ alt: 'Sample photograph 1', tone: 'red' }, { alt: 'Sample photograph 2', tone: 'lilac' }, { alt: 'Sample photograph 3', tone: 'ink' }, { alt: 'Sample photograph 4', tone: 'acid' }] })
  ];
}

function Report(p) {
  var r = PB[p.id];
  return h('article', { className: 'report', id: 'report-body' },
    h(S.ReadingProgress, { target: '#report-body' }),
    h('header', { className: 'report__head' }, h(Wrap, null,
      h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, { label: 'Research', href: '#research' }, { label: r.no }] }),
      h('div', { className: 'report__top' }, h('span', { className: 'sib-rcard__no' }, r.no), h(S.PublicationLabel, { pub: 'research' }, 'Research brief'), h(S.Tag, null, 'Sample')),
      h('h1', { className: 'report__title' }, r.title),
      h('p', { className: 'article__standfirst' }, r.standfirst),
      h('dl', { className: 'report__facts' }, [['Authors', P[r.author].name + ' (sample)'], ['Published', '[Date]'], ['Method', '[Method]'], ['Sample', '[n = 000]'], ['Topics', r.topics.map(function (t) { return T[t].label; }).join(', ')]].map(function (f) { return h('div', { key: f[0] }, h('dt', null, f[0]), h('dd', null, f[1])); })),
      h('div', { className: 'report__actions' }, h(S.Button, { icon: 'download', disabled: true }, 'Download PDF (at launch)'), h(S.Button, { variant: 'secondary', icon: 'citation', href: '#cite' }, 'Cite this brief')))),
    h(Wrap, null,
      COVERS[r.id] && h(S.ImageFigure, Object.assign({ ratio: '21 / 9', tone: 'blue', eager: true, caption: 'Sample cover · concept illustration generated for layout. It carries no data.', credit: 'Illustration: [Artist] for SIB°', className: 'report__hero' }, coverImg(r.id, '21 / 9', '(min-width: 1280px) 1200px, 100vw'))),
      h('section', { className: 'findings', 'aria-labelledby': 'kf-h' }, h('h2', { id: 'kf-h', className: 'subhead' }, 'Key findings'),
        h('ol', null, [1, 2, 3].map(function (n) { return h('li', { key: n }, h('span', { className: 'findings__n' }, n), h('p', null, '[Finding ' + n + ': one sentence, with the evidence strength stated.]')); }))),
      h('div', { className: 'report__grid' },
        h('aside', { className: 'report__side' }, h('p', { className: 'sib-meta' }, 'Report sections'), h('ol', null, ['Summary', 'Data', 'Method', 'Limitations'].map(function (s, i) { return h('li', { key: s }, h('a', { href: '#rs-' + i }, s)); })), h(S.ProgressRing, { value: .25, label: 'Sections read (sample)' })),
        h('div', { className: 'report__main' },
          h(S.Tabs, { label: 'Report views', tabs: [
            { id: 'sum', label: 'Summary', content: h('div', { className: 'sib-prose' }, h('h2', { id: 'rs-0' }, 'Summary'), h('p', null, '[Three-paragraph summary of the question, the approach and what was found. Plain language first, then specifics.]'), h('p', null, '[Why it matters for ' + r.topics.map(function (t) { return T[t].label.toLowerCase(); }).join(' and ') + '.]', h(S.FootnoteRef, { n: 1 }))) },
            { id: 'data', label: 'Data', content: h('div', { className: 'stack' }, h('h2', { id: 'rs-1', className: 'subhead' }, 'Data'), h(S.BarChart, { title: '[Measure] by [group]', sample: true, unit: '%', data: [{ label: 'Group A', value: 29 }, { label: 'Group B', value: 47 }, { label: 'Group C', value: 35 }, { label: 'Group D', value: 64 }], highlight: 'Group D', source: '[Dataset, year]', xLabel: 'Group', yLabel: 'Share' }),
              h('div', { className: 'sib-tablewrap' }, h('table', { className: 'sib-table' }, h('caption', { className: 'sib-meta' }, 'Table 1 · Sample data'), h('thead', null, h('tr', null, ['Group', '[Measure 1]', '[Measure 2]', '[Measure 3]', 'n'].map(function (c) { return h('th', { key: c, scope: 'col' }, c); }))), h('tbody', null, ['A', 'B', 'C', 'D'].map(function (g, i) { return h('tr', { key: g }, h('th', { scope: 'row' }, 'Group ' + g), h('td', null, [29, 47, 35, 64][i] + '%'), h('td', null, '00.0'), h('td', null, '00.0'), h('td', null, '000')); }))))) },
            { id: 'method', label: 'Method', content: h('div', { className: 'sib-prose' }, h('h2', { id: 'rs-2' }, 'Method'), h('p', null, '[How the data was collected, who was included, and how it was checked. Link the questionnaire and code.]'), h('h2', { id: 'rs-3' }, 'Limitations'), h('p', null, '[What this brief cannot tell you.]', h(S.FootnoteRef, { n: 2 }))) }] }),
          h('div', { id: 'cite' }, h(S.Citation, { text: P[r.author].name + ' ([Year]). ' + r.title + '. SIB Research ' + r.no + '. Social Issues Bubble. [URL]' })),
          h(S.Footnotes, { items: ['[Source 1, full citation].', '[Source 2, full citation].'] })))),
    h('section', { className: 'sec related' }, h(Wrap, null, h(S.SectionHeader, { title: 'More', emphasis: 'research' }), h('div', { className: 'research3' }, PUBS.filter(function (x) { return x.kind === 'research' && x.id !== r.id; }).map(function (x) { return h(S.ResearchCard, { key: x.id, image: coverImg(x.id, '16 / 9', RC_SIZES), number: x.no, title: x.title, href: '#report-' + x.id, finding: '[Key finding placeholder.]', sample: true }); })))));
}

function Contributors() {
  var _t = useState(null), t = _t[0], setT = _t[1];
  var list = PEOPLE.filter(function (p) { return !t || p.topics.indexOf(t) > -1; });
  return h(F, null, h(PageHead, { kicker: 'Our Team', title: 'The people in the bubble', intro: 'The core team, writers and editors behind SIB°. People appear here with their consent.' }),
    h(Section, { id: 'core-team' }, h(S.SectionHeader, { id: 'core-team-h', title: 'Core', emphasis: 'team' }), h(TeamStructure)),
    h(Section, null, h(S.SectionHeader, { title: 'Meet', emphasis: 'everyone' }), h(S.TopicFilter, { topics: TOPICS.filter(function (x) { return PEOPLE.some(function (p) { return p.topics.indexOf(x.id) > -1; }); }).map(function (x) { return { id: x.id, label: x.label }; }), value: t, onChange: setT }),
      list.length ? h('div', { className: 'people3 peoplegrid' }, list.map(function (p) { return h(AuthorCardP, { key: p.id, name: pname(p), role: p.role, bio: p.bio, href: personHref(p.id), topics: p.topics.map(function (x) { return T[x].label; }) }); })) : h(S.EmptyState, null)));
}
function Profile(p) {
  var c = P[p.id], items = PUBS.filter(function (x) { return (x.authors || [x.author]).indexOf(c.id) > -1; });
  return h(F, null, h('header', { className: 'phead' }, h(Wrap, null, h(S.Breadcrumbs, { items: [{ label: 'Home', href: '#home' }, { label: 'Our Team', href: '#contributors' }, { label: c.name }] }),
    h('div', { className: 'profilehead' }, h(AuthorCardP, { name: pname(c), role: c.role, bio: c.bio, size: 'l', level: 1, topics: c.topics.map(function (x) { return T[x].label; }) }),
      h('dl', { className: 'facts' }, h('dt', null, 'Pieces'), h('dd', null, items.length), h('dt', null, 'Writes about'), h('dd', null, c.topics.map(function (x) { return T[x].label; }).join(', ')), h('dt', null, c.real ? 'Contact' : 'Elsewhere'), h('dd', null, c.real ? h(F, null, h('a', { href: 'mailto:' + CONTACT.editorial }, CONTACT.editorial), (c.links || []).map(function (l) { return h(F, { key: l.label }, h('br'), h(S.TextLink, { href: l.href, external: true }, l.label)); })) : '[Links the contributor chooses to share]'))))),
    c.quote && h(Section, { className: 'profilequote' }, h(S.PullQuote, { tone: 'perspectives', cite: '— ' + c.quoteBy + ' · chosen by ' + c.name }, c.quote)),
    h(Section, null, h(S.SectionHeader, { title: 'Published', emphasis: 'work' }), items.length ? h('div', { className: 'archive archive--three' }, items.map(function (x) { return card(x, { standfirst: true }); })) : h('p', { className: 'profile__none' }, 'Nothing published on the site yet. New pieces will appear here.')));
}

function OurWork() {
  var progs = [['Original writing', 'Essays, articles, curations and infographics, published on Substack and here.', 'perspectives'], ['Educational campaigns', 'Campaigns that unpack complex social topics in plain language.', 'education'], ['Multimedia and zines', 'Multimedia projects and digital zines centred on youth voices.', 'media'], ['Collaborations', 'Work with youth-led and nonprofit organisations: cross-posts, joint campaigns, guest columns and co-hosted events.', 'community']];
  return h(F, null, h(PageHead, { kicker: 'Our work', title: 'Beyond the page', intro: 'Social Issues Bubble works across formats and platforms to meet people where they are.' }),
    h(Section, null, h('ol', { className: 'progs' }, progs.map(function (pg, i) { return h('li', { key: i, className: 'prog' }, h('span', { className: 'prog__n' }, String(i + 1).padStart(2, '0')), h(S.Icon, { name: pg[2], size: 32 }), h('h2', { className: 'prog__t' }, pg[0]), h('p', null, pg[1])); })),
      h('h2', { className: 'subhead' }, 'Programmes'),
      h('a', { className: 'compteaser', href: '#ambassadors' }, h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Founding Ambassador Programme'), h('span', { className: 'compteaser__sub' }, 'A volunteer role connecting your community with SIB°'), h('span', { className: 'compteaser__go' }, 'Open the programme page →')),
      !HELD['chapters-start'] && h('a', { className: 'compteaser', href: '#chapters-start' }, h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Start a chapter'), h('span', { className: 'compteaser__sub' }, 'Bring SIB° to your campus or city'), h('span', { className: 'compteaser__go' }, 'Open the chapter page →')),
      !HELD['essay-competition-2026'] && h('a', { className: 'compteaser', href: '#essay-competition-2026' }, h('span', { className: 'compteaser__tag' }, 'Essay competition'), h('span', { className: 'compteaser__title' }, 'Across Borders, Unequal Futures'), h('span', { className: 'compteaser__sub' }, 'SIB × YSP International Youth Essay Competition 2026'), h('span', { className: 'compteaser__go' }, 'Open the competition page →')),
      h('div', { className: 'graphicrow' }, h('img', { alt: 'Overlapping discs: writing, research, the podcast and community work.', src: '/img/our-work.webp', className: 'overlapimg', loading: 'lazy', width: 1200, height: 800 }), h('div', null, h('h2', { className: 'subhead' }, 'Where we’re heading'), h('p', null, 'Perspectives and curations come first. SIB Research, Dialogues, The SIB Review and The Bubble Podcast are on the way, and each will feed the others.'), h('p', null, 'Our main platforms are Instagram, LinkedIn and ', h('a', { className: 'sib-link', href: SUBSTACK, rel: 'noopener', target: '_blank' }, 'Substack'), ', with plans to expand into YouTube and a podcast on Spotify.')))));
}
function Events() {
  return h(F, null, h(PageHead, { kicker: 'Events', title: 'Come and argue well', intro: 'Workshops, talks and co-hosted virtual events. Listings appear here once they are confirmed.' }),
    h(Section, null,
      !HELD['essay-competition-2026'] && h('a', { className: 'compteaser', href: '#essay-competition-2026' }, h('span', { className: 'compteaser__tag' }, 'Essay competition'), h('span', { className: 'compteaser__title' }, 'Across Borders, Unequal Futures'), h('span', { className: 'compteaser__sub' }, 'SIB × YSP International Youth Essay Competition 2026'), h('span', { className: 'compteaser__go' }, 'Open the competition page →')),
      h('h2', { className: 'subhead' }, 'What’s coming'), h('div', { className: 'soongrid' }, EVENT_FORMATS.map(function (f) { var a = artFor(slugify(f[0]), '4 / 3', '(min-width: 900px) 30vw, 90vw'); return h(Soon, { key: f[0], img: a ? a.src : f[2], imgSet: a && a.srcSet, imgSizes: a && a.sizes, imgFocus: a && a.focus, title: f[0], body: f[1] }); })),
      h('p', { className: 'soon__more' }, 'No dates yet. Follow ', h('a', { className: 'sib-link', href: 'https://www.instagram.com/socialissuesbubble/', target: '_blank', rel: 'noopener' }, '@socialissuesbubble'), ' to hear about events first.')));
}
function About() {
  var P = function (t) { return h('p', null, t); };
  var values = [['Empathy', 'We strive to understand and honour lived experiences, especially those different from our own.', 'community'], ['Inclusivity', 'We amplify diverse perspectives, particularly voices that have been historically marginalised or silenced.', 'share'], ['Integrity', 'We commit to accuracy, accountability and thoughtful research. Care is a form of rigour.', 'citation'], ['Reflection', 'We believe learning is ongoing, and that unlearning is just as important as knowing.', 'search'], ['Youth voice', 'We recognise young people not as future leaders, but as present ones, capable of shaping narratives now.', 'author']];
  var ul = function (items) { return h('ul', { className: 'complist complist--tight' }, items.map(function (t, i) { return h('li', { key: i }, t); })); };
  return h(F, null, h(PageHead, { kicker: 'About SIB°', serif: true, title: 'Inside the Bubble.', intro: 'We are a youth-led, awareness-driven digital platform dedicated to unpacking social stigmas, amplifying underrepresented voices and cultivating spaces for thoughtful, critical conversation.', aside: h('figure', { className: 'pheadfig' }, h('img', { className: 'pheadart', src: '/img/about-concept.webp', alt: 'Cut-paper hands work together on papers and charts spread over a table.', width: 1200, height: 800 }), h('figcaption', { className: 'sib-meta' }, 'Concept illustration · placeholder for the documentary photograph')) }),
    h(Section, null, h('div', { className: 'aboutsplit' },
      h('div', { className: 'sib-prose' },
        h('h2', null, 'Why we exist'),
        h('p', { className: 'lede' }, 'Social issues are often framed as distant: headlines that belong to “elsewhere”, problems that exist outside our personal lives. In reality, they live quietly among us, in the languages we inherit, the systems we move through, the histories we’re taught to forget and the identities we’re still learning how to name.'),
        P('Social Issues Bubble was created from this understanding. We believe that storytelling, education and community-based activism are not separate practices, but deeply interconnected ones.'),
        h('h2', null, 'How we began'),
        h('p', null, 'Social Issues Bubble was founded by ', h('a', { href: '#contributor-mei-tong' }, 'Mei Tong'), ' and is supported by students and creatives across disciplines: people who came to social awareness not through a single academic path, but through lived experience, curiosity and the discomfort of unanswered questions.'),
        P('We found that many conversations around justice were either oversimplified for virality or locked behind inaccessible circles. Nuance was lost. Empathy became a performance. Young voices were, more often than not, spoken about rather than listened to.'),
        P('This platform exists to slow that process down. We navigate the intersections of mental health, identity, race, gender, class, culture, education and belonging: not as isolated topics, but as overlapping realities. We are built around learning, unlearning and listening. Together, we imagine a world where understanding is not passive, but practised.')),
      h('div', { className: 'aboutlogo' }, h(S.Logo, { height: 120, animated: true }), h('p', { className: 'sib-meta' }, 'Social Issues Bubble · SIB°')))),
    h(Section, { className: 'about-vm' }, h('div', { className: 'aboutvm' },
      h('div', { className: 'compbox aboutvm__box' }, h('p', { className: 'sib-meta' }, 'Our vision'), h('h2', { className: 'aboutvm__t' }, 'A world where understanding and awareness of social issues lead to informed action and lasting change.'), P('This means moving beyond surface-level engagement: asking harder questions, sitting with discomfort and resisting the urge to reduce complex lives into soundbites.')),
      h('div', { className: 'compbox aboutvm__box' }, h('p', { className: 'sib-meta' }, 'Our mission'), h('h2', { className: 'aboutvm__t' }, 'To educate, inspire and mobilise young people through accessible, engaging content on social justice, human rights and cultural understanding.'),
        h('p', null, 'We aim to:'), ul(['spark dialogue rather than dictate conclusions;', 'foster critical thought rather than reactive opinion;', 'bridge past and present by grounding current issues in historical and cultural context.']),
        P('Ultimately, we hope to nurture a community that feels informed, empowered and capable of imagining alternatives.')))),
    h(Section, null, h('h2', { className: 'subhead' }, 'Our community values'),
      h('div', { className: 'principles principles--five' }, values.map(function (x, i) {
        return h('div', { key: i, className: 'principle' }, h('span', { className: 'principle__ring' }, h(S.Icon, { name: x[2], size: 28 })), h('h3', { className: 'principle__t' }, x[0]), h('p', null, x[1]));
      }))),
    h(Section, null, h('div', { className: 'aboutcols' },
      h('div', { className: 'sib-prose' }, h('h2', null, 'What we do'), P('Social Issues Bubble works across formats and platforms to meet people where they are. Our work includes:'),
        ul(['Original content such as infographics, essays and articles.', 'Educational campaigns that unpack complex social topics accessibly.', 'Multimedia projects and digital zines centred on youth voices.', 'Collaborations with youth-led and nonprofit organisations.']),
        P('Our primary platforms are Instagram, LinkedIn and Substack, with plans to expand to YouTube and Spotify with our own podcast. Substack is where we go deeper: essays, letters, reflections and long-form analysis that need time, care and attention.')),
      h('div', { className: 'sib-prose' }, h('h2', null, 'Who this space is for'), P('Students, educators, youth advocates, researchers and anyone passionate about equity, history and justice.'), P('You don’t need prior knowledge. You don’t need the “right” vocabulary. What matters is curiosity, respect and the willingness to learn.'),
        h('h2', null, 'The people behind SIB'), P('Social Issues Bubble is sustained by a global, youth-led team of volunteers, editors, designers, researchers, translators, strategists and community caretakers. We believe diverse lived experiences are valid forms of expertise, and we welcome contributors from around the world.'),
        h('p', null, h('a', { href: '#contributors' }, 'Meet our team'), '.')))),
    h(Section, { id: 'team', anchor: 'team' }, h(S.SectionHeader, { id: 'team-h', title: 'Our core', emphasis: 'team' }), h(TeamStructure)),
    h(Section, null, h('div', { className: 'aboutcols' },
      h('div', { className: 'sib-prose' }, h('h2', null, 'Volunteer with us'), P('Roles at Social Issues Bubble are flexible, remote and designed to nurture growth rather than extract labour. Involvement ranges from a few hours a month to longer-term leadership roles. Volunteers may contribute through:'),
        ul(['Research, writing and editing.', 'Visual design and infographics.', 'Translation (English ↔ Chinese and other languages).', 'Social media and media strategy.', 'Outreach, partnerships and community care.', 'Zine curation and archival projects.']),
        P('We respect rest, mental health and time zones. Activism should be sustainable, not exhausting.'),
        h('p', null, h('a', { href: '#get-involved' }, 'Ways to get involved'), ', including the ', h('a', { href: '#ambassadors' }, 'Founding Ambassador Programme'), ' and ', h(S.TextLink, { href: LEADERSHIP_FORM, external: true }, 'leadership roles'), '.')),
      h('div', { className: 'sib-prose' }, h('h2', null, 'Collaborate with us'), P('We welcome collaboration with youth-led organisations, student clubs, nonprofits, educators, artists and grassroots collectives. Collaborations may include:'),
        ul(['Cross-posting partnerships.', 'Joint social media campaigns.', 'Zine and archive features.', 'Guest interviews and columns.', 'Co-hosted virtual events.', 'Content localisation and translation.', 'Volunteer exchanges and platform shoutouts.']),
        P('We believe collective education and storytelling can create real-world awareness when done with care.'),
        h('p', null, h(S.TextLink, { href: COLLAB_FORM, external: true }, 'Send a collaboration request'), '.')))),
    h(Section, { className: 'about-invite' }, h('div', { className: 'aboutinvite' },
      h('div', null, h('p', { className: 'aboutinvite__lead' }, 'Social Issues Bubble is not a finished product. It is a living space.'), P('Whether you are here to read quietly, question deeply, contribute creatively or build alongside us, you are welcome.'), h('p', { className: 'aboutinvite__close' }, 'Awareness is not the end. It is the beginning of care.')),
      h('dl', { className: 'facts aboutcontact' }, h('dt', null, 'Email'), h('dd', null, h('a', { href: 'mailto:' + CONTACT.general }, CONTACT.general)), h('dt', null, 'Instagram'), h('dd', null, h(S.TextLink, { href: 'https://www.instagram.com/socialissuesbubble/', external: true }, '@socialissuesbubble')), h('dt', null, 'TikTok'), h('dd', null, h(S.TextLink, { href: 'https://www.tiktok.com/@socialissuesbubble', external: true }, '@socialissuesbubble')), h('dt', null, 'LinkedIn'), h('dd', null, h(S.TextLink, { href: SOCIAL.linkedin, external: true }, 'Social Issues Bubble'))))),
    h(GetInvolvedBand, null));
}
function GetInvolved() {
  var depts = [['Editorial & Zine', 'Write, edit, research and fact-check essays, perspectives and The SIB Review zine.', 'perspectives'], ['Creative & Design', 'Illustration, graphic design, infographics, video, Instagram and TikTok.', 'media'], ['Interviews & Audio', 'Interviews, roundtables, The Bubble Podcast and transcripts.', 'share'], ['Partnerships & Outreach', 'Partner organisations, events, Founding Ambassadors and chapters.', 'community']];
  var ext = { target: '_blank', rel: 'noopener noreferrer' };
  return h(F, null, h(PageHead, { kicker: 'Get involved', title: 'The bubble is bigger ', emphasis: 'with you in it.', intro: 'Roles at SIB° are flexible and remote, from a few hours a month to longer-term leadership. We respect rest, mental health and time zones.' }),
    // 1 — Sign up (the main action), with the open-door illustration
    h(Section, { className: 'sec--tight-b' },
      h('div', { className: 'gijoin gijoin--art' },
        h('div', { className: 'gijoin__copy' },
          h('p', { className: 'sib-meta' }, 'Join Us · open all year'),
          h('h2', { className: 'gijoin__title' }, 'Be a ', h('mark', null, 'SIB° member'), '.'),
          h('p', { className: 'gijoin__sub' }, 'Sign up to volunteer in one of our four departments. The form takes about 10 minutes, no experience is needed, and we review sign-ups on a rolling basis.'),
          h('div', { className: 'gijoin__ctas' },
            h(S.Button, Object.assign({ href: VOLUNTEER_FORM, size: 'l', iconEnd: 'arrow-up-right' }, ext), 'Sign up to volunteer'),
            h('p', { className: 'sib-meta' }, 'Opens a Google Form · Questions: ', h('a', { href: 'mailto:' + CONTACT.careers }, CONTACT.careers)))),
        h('img', { className: 'gijoin__art', src: '/img/join/door.webp', alt: 'Illustration: two young people welcome a third through an open door full of speech bubbles.', width: 1400, height: 880, fetchpriority: 'high' }))),
    // 2 — Where you could help, with the tools illustration
    h(Section, { className: 'sec--tight-t sec--tight-b' },
      h('div', { className: 'gihelp' },
        h('img', { className: 'gihelp__art', src: '/img/join/tools.webp', alt: 'Illustration: a pen and pages, a microphone, a megaphone, a sketchbook, a magnifying glass and a group of people.', width: 1000, height: 888, loading: 'lazy' }),
        h('div', null,
          h('h2', { className: 'subhead' }, 'Where you could help'),
          h('ol', { className: 'giroutes' }, depts.map(function (r, i) { return h('li', { key: i }, h('span', { className: 'principle__ring' }, h(S.Icon, { name: r[2], size: 24 })), h('div', null, h('h3', { className: 'giroutes__t' }, r[0]), h('p', { className: 'giroutes__d' }, r[1]))); })),
          h('p', { className: 'gihelp__note' }, 'Activism should be sustainable, not exhausting.')))),
    // 3 — More ways to join, under the team illustration
    h(Section, { className: 'sec--tight-t' },
      h('div', { className: 'gimore2' },
        h('div', { className: 'gimore2__head' },
          h('h2', { className: 'subhead' }, 'More ways to join'),
          h('p', null, 'Ready to lead, represent your community or start something where you live?')),
        h('img', { className: 'gimore2__art', src: '/img/join/team.webp', alt: 'Illustration: five young people writing, sketching, presenting a chart and speaking into a microphone under large speech bubbles.', width: 1400, height: 935, loading: 'lazy' })),
      h('div', { className: 'gimore2__cards' },
        h('a', Object.assign({ className: 'compteaser', href: LEADERSHIP_FORM }, ext), h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Leadership roles'), h('span', { className: 'compteaser__sub' }, 'Director and Lead roles across our four departments, with a 6-month commitment'), h('span', { className: 'compteaser__go' }, 'Apply on Google Forms ↗')),
        h('a', { className: 'compteaser', href: '#ambassadors' }, h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Founding Ambassadors'), h('span', { className: 'compteaser__sub' }, 'A volunteer role connecting your community with SIB°'), h('span', { className: 'compteaser__go' }, 'Open the programme page →')),
        !HELD['chapters-start'] && h('a', { className: 'compteaser', href: '#chapters-start' }, h('span', { className: 'compteaser__tag' }, 'Applications open'), h('span', { className: 'compteaser__title' }, 'Start a chapter'), h('span', { className: 'compteaser__sub' }, 'Up to three founding chapters, anywhere in the world. Apply by 31 December'), h('span', { className: 'compteaser__go' }, 'Open the chapter page →')))));
}
// Policy pages: text comes from site/content/policies.json, written from the policy documents and rendered at build time.
function PolicyPage(p) {
  var d = POLICIES[p.id];
  return h(F, null, h(PageHead, { crumbs: [{ label: 'Home', href: '#home' }, { label: 'Editorial standards', href: '#standards' }, { label: d.kicker }], kicker: d.kicker, title: d.title, intro: 'Last updated ' + d.updated + '. Questions: ' + EMAIL + '.' }),
    h(Section, { className: 'policy' }, h('div', { className: 'article__grid' },
      h('nav', { className: 'toc', 'aria-label': 'On this page' }, h('p', { className: 'sib-meta' }, 'On this page'), h('ol', null, d.toc.map(function (t) { return h('li', { key: t[0] }, h('a', { href: '#' + t[0] }, t[1])); }))),
      h('div', { className: 'sib-prose policy__body', dangerouslySetInnerHTML: { __html: d.html } }))));
}
function Standards() {
  var items = [['integrity', 'Accuracy and research', 'We commit to accuracy, accountability and thoughtful research. Care is a form of rigour. Pieces list the sources and resources they draw on.'],
    ['dialogue', 'Dialogue, not dictation', 'We aim to spark dialogue rather than dictate conclusions, and to ground current issues in historical and cultural context.'],
    ['corrections', 'Corrections', h(F, null, 'Spotted an error? Email ', h('a', { className: 'sib-link', href: 'mailto:' + CONTACT.editorial + '?subject=' + encodeURIComponent('Correction') }, CONTACT.editorial), ' with the page and what’s wrong, and we’ll review it.')],
    ['privacy', 'Privacy and programmes', h(F, null, 'How we handle applicant information is set out in our ', h('a', { className: 'sib-link', href: '#privacy' }, 'privacy notice'), '. Programme rules: ', h('a', { className: 'sib-link', href: '#ambassador-terms' }, 'Ambassador Programme Terms'), ', the ', h('a', { className: 'sib-link', href: '#ambassador-tracking-policy' }, 'tracking and verification policy'), ' and the ', h('a', { className: 'sib-link', href: '#chapter-terms' }, 'Chapter Terms and Charter'), '.')]];
  return h(F, null, h(PageHead, { kicker: 'Editorial standards', serif: true, title: 'How we decide what to publish', intro: 'A plain-language summary of how SIB° works. Fuller policies will be published here as they are adopted.' }), h(PageArt, { k: 'editorial-standards' }),
    h(Section, null, h('div', { className: 'narrow' }, h(S.Accordion, { defaultOpen: ['integrity'], items: items.map(function (x) { return { id: x[0], title: x[1], content: h('p', null, x[2]) }; }) }))));
}
function Impact() {
  var will = [['Readers reached', 'Across the website, Substack and social media'], ['Young contributors published', 'Writers, artists and researchers'], ['Ambassadors and chapters', 'With their current status'], ['Events held', 'Online and in person']];
  return h(F, null, h(PageHead, { kicker: 'Impact & transparency', title: 'What we do with what we’re given', intro: 'We publish numbers only once they have been checked. This page shows what we will report and how.' }),
    h(Section, null,
      h(S.SectionHeader, { title: 'Essay competition ', emphasis: '2026' }),
      h('div', { className: 'impactgrid' }, [[String(STATS.countries), 'Countries', 'The most entries came from India, Indonesia and Rwanda'], ['5', 'Continents', 'Africa, Asia, Europe, the Americas and Oceania']].map(function (k) { return h('div', { key: k[1], className: 'impact' }, h('p', { className: 'impact__v' }, k[0]), h('p', { className: 'sib-meta' }, k[1]), h('p', null, k[2])); })),
      h('p', { className: 'sib-meta' }, 'Counted from entry forms as of ' + STATS.asOf + ', with invalid entries removed. Full breakdown on the competition page.'),
      h(S.Notice, { tone: 'info', title: 'More figures coming soon.' }, h('p', null, 'SIB° will not publish reach or impact numbers before they are verified. The first full report will follow the founding Ambassador cohort, which ends on 23 February 2027.')),
      h('div', { className: 'impactgrid' }, will.map(function (k) { return h('div', { key: k[0], className: 'impact' }, h('p', { className: 'impact__v' }, h('span', { className: 'soon__tag' }, 'Coming soon')), h('p', { className: 'sib-meta' }, k[0]), h('p', { className: 'impact__how' }, k[1])); })),
      h('h2', { className: 'subhead' }, 'Funding'),
      h('p', null, 'All SIB° roles are volunteer. Any funding SIB° receives will be listed here with its source, and funders will have no say over what we publish.')));
}
// Partner organisations. Add an entry when a partnership is confirmed; logos only as supplied by the partner.
var PARTNERS = [
  { id: 'ysp', name: 'Youth for Sustainable Policy', kind: 'Programme partner', logo: null,
    about: 'Youth for Sustainable Policy connects young people with sustainability and policy discussions.',
    together: 'Co-organiser of the SIB × YSP International Youth Essay Competition 2026, Across Borders, Unequal Futures, which drew essays from young writers in ' + STATS.countries + ' countries.' },
  { id: 'brainink', name: 'BrainInk Magazine', kind: 'Publication partner', logo: '/img/partners/brainink.png', about: '', together: '' }
];
function PartnerCard(p) {
  var d = p.d;
  return h('article', { className: 'partnercard' },
    h('div', { className: 'partnercard__logo' }, d.logo ? h('img', { src: d.logo, alt: d.name + ' logo', loading: 'lazy' }) : h('span', { className: 'partnercard__mark' }, d.name)),
    h('div', { className: 'partnercard__body' },
      h('p', { className: 'sib-meta' }, d.kind),
      h('h3', { className: 'partnercard__name' }, d.name),
      d.about && h('p', null, d.about),
      d.together && h('p', { className: 'partnercard__together' }, d.together),
      d.url && h(S.TextLink, { href: d.url, external: true }, 'Visit ' + d.name)));
}
function CollabPanel() {
  return h('div', { className: 'gijoin gijoin--collab' },
    h('div', null,
      h('p', { className: 'sib-meta' }, 'Partnerships · open all year'),
      h('h2', { className: 'gijoin__title' }, 'Let’s ', h('mark', null, 'work together'), '.'),
      h('p', { className: 'gijoin__sub' }, 'Schools, NGOs, youth organisations, publications and researchers: propose a co-published series, an interview, an event or a campaign. The form takes about 15 minutes and our Partnerships & Outreach team replies by email.')),
    h('div', { className: 'gijoin__ctas' },
      h(S.Button, { href: COLLAB_FORM, size: 'l', iconEnd: 'arrow-up-right', target: '_blank', rel: 'noopener noreferrer' }, 'Send a collaboration request'),
      h('p', { className: 'sib-meta' }, 'Opens a Google Form · Or email ', h('a', { href: 'mailto:' + CONTACT.partnerships }, CONTACT.partnerships))));
}
function Partners() {
  var ways = [['Co-published essays and series', 'perspectives'], ['Interviews, roundtables and podcast episodes', 'share'], ['Research and data projects', 'education'], ['Events, workshops and competitions', 'community'], ['Campaigns and cross-promotion', 'media'], ['Contributions to The SIB Review zine', 'culture']];
  return h(F, null, h(PageHead, { kicker: 'Partners', title: 'Our ', emphasis: 'partners.', intro: 'The organisations we work with to help young people understand and act on social issues.' }), h(PageArt, { k: 'partnerships' }),
    h(Section, null, h(S.SectionHeader, { id: 'partners-h', title: 'Who we ', emphasis: 'work with' }),
      h('div', { className: 'partnergrid' }, PARTNERS.map(function (d) { return h(PartnerCard, { key: d.id, d: d }); }))),
    h(Section, null, h('div', null, h('h2', { className: 'subhead' }, 'How we partner'), h('ol', { className: 'giroutes giroutes--cols' }, ways.map(function (r, i) { return h('li', { key: i }, h('span', { className: 'principle__ring' }, h(S.Icon, { name: r[1], size: 24 })), h('div', null, h('h3', { className: 'giroutes__t' }, r[0]))); })))),
    h(Section, null, h(CollabPanel)));
}
// Homepage strip: partner logos and a way in.
function PartnerStrip() {
  return h(Section, { id: 'partners-home', className: 'partners-home' }, h(Reveal, { kind: 'sweep' }, h(S.SectionHeader, { id: 'partners-home-h', title: 'Our', emphasis: 'partners', action: { label: 'All partners', href: '#partners' } })),
    h('div', { className: 'partnerstrip' },
      PARTNERS.map(function (d) { return h('a', { key: d.id, href: '#partners', className: 'partnerstrip__item' }, h('span', { className: 'partnerstrip__logo' }, d.logo ? h('img', { src: d.logo, alt: '', loading: 'lazy' }) : h('span', { className: 'partnercard__mark' }, d.name)), h('span', { className: 'partnerstrip__name' }, d.name), h('span', { className: 'sib-meta' }, d.kind)); }),
      h('a', { href: COLLAB_FORM, target: '_blank', rel: 'noopener noreferrer', className: 'partnerstrip__item partnerstrip__item--cta' }, h('span', { className: 'partnerstrip__plus', 'aria-hidden': 'true' }, '+'), h('span', { className: 'partnerstrip__name' }, 'Become a partner'), h('span', { className: 'sib-meta' }, 'Send a collaboration request ↗'))));
}
function Contact() {
  var _c = useState(''), msg = _c[0], setMsg = _c[1];
  var _s = useState(null), sent = _s[0], setSent = _s[1];
  var email = CONTACT.general;
  var dir = [['general', 'General', 'Questions and anything else'], ['editorial', 'Editorial', 'Corrections and editorial questions'], ['submissions', 'Submissions', 'Pitches and finished pieces'], ['partnerships', 'Partnerships', 'Collaborations and chapters'], ['newsletter', 'Newsletter', 'Subscriptions and newsletter questions'], ['competitions', 'Competitions', 'Essay competitions and entries'], ['careers', 'Recruitment', 'Volunteering, ambassadors and team roles'], ['privacy', 'Privacy', 'Data protection and privacy requests']];
  var topics = [{ value: 'submissions', label: 'A pitch' }, { value: 'editorial', label: 'A correction' }, { value: 'partnerships', label: 'A partnership' }, { value: 'careers', label: 'Volunteering' }, { value: 'competitions', label: 'A competition' }, { value: 'privacy', label: 'Privacy' }, { value: 'general', label: 'Something else' }];
  function copy() { try { navigator.clipboard.writeText(email).then(function () { setMsg('Copied'); }, function () { setMsg('Select the address to copy it'); }); } catch (e) { setMsg('Select the address to copy it'); } }
  return h(F, null, h(PageHead, { kicker: 'Contact', title: 'Say hello', intro: 'Pitches, corrections, partnerships or questions. We read everything.' }), h(PageArt, { k: 'partnerships' }),
    h(Section, null,
      h(CollabPanel),
      h('div', { className: 'gi' },
      h('div', { className: 'stack' },
        h('div', { className: 'contactline' }, h('p', { className: 'sib-meta' }, 'Email'), h('p', { className: 'contactline__v' }, h('span', { className: 'selectable' }, email)), h(S.Button, { variant: 'secondary', size: 's', icon: 'link', onClick: copy }, 'Copy address'), h('span', { className: 'sib-meta', role: 'status' }, msg)),
        h('div', { className: 'contactline' }, h('p', { className: 'sib-meta' }, 'Corrections'), h('p', null, 'Tell us the page and what’s wrong at ', h('a', { className: 'sib-link', href: 'mailto:' + CONTACT.editorial + '?subject=' + encodeURIComponent('Correction') }, CONTACT.editorial), '. See our ', h('a', { className: 'sib-link', href: '#standards' }, 'editorial standards'), '.')),
        h('div', { className: 'contactline' }, h('p', { className: 'sib-meta' }, 'Direct lines'),
          h('dl', { className: 'facts contactdir' }, dir.map(function (d) { return h(F, { key: d[0] }, h('dt', null, d[1]), h('dd', null, h('a', { className: 'sib-link', href: 'mailto:' + CONTACT[d[0]] }, CONTACT[d[0]]), h('span', { className: 'contactdir__use' }, d[2]))); })))),
      h('div', { className: 'giform' }, sent ? h(S.Notice, { tone: 'success', live: true, title: 'Your email app should now be open.' }, h('p', null, 'Press send there. If nothing opened, email ' + sent + ' directly.')) :
        h('form', { className: 'stack', onSubmit: function (e) { e.preventDefault(); var f = e.target; var to = CONTACT[f.ct_topic.value] || email; location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(f.ct_topic.options[f.ct_topic.selectedIndex].text + ' from ' + f.ct_name.value) + '&body=' + encodeURIComponent(f.ct_msg.value + '\n\n' + f.ct_name.value + ' · ' + f.ct_email.value); setSent(to); } }, h(S.TextField, { id: 'ct_name', name: 'ct_name', label: 'Your name', autoComplete: 'name', required: true }), h(S.TextField, { id: 'ct_email', name: 'ct_email', label: 'Email address', type: 'email', autoComplete: 'email', required: true }), h(S.Select, { id: 'ct_topic', name: 'ct_topic', label: 'About', options: topics }), h(S.TextField, { id: 'ct_msg', name: 'ct_msg', label: 'Message', multiline: true, required: true }), h('p', { className: 'sib-meta' }, 'Sending opens your email app, addressed to the right team. Nothing is stored on this website.'), h(S.Button, { type: 'submit', iconEnd: 'arrow-right' }, 'Send message'))))));
}

/* ---------------- Search ---------------- */
/* ---------------- Search: the discovery engine ----------------
 * Everything runs in the browser over the catalogue that ships with the site: titles, standfirsts,
 * topics, authors and the full text of published essays. No external search service is involved.
 */
var SEARCH_FILTERS = [['all', 'All'], ['publications', 'Publications'], ['research', 'Research'], ['perspectives', 'Perspectives'], ['podcast', 'Podcast'], ['topics', 'Topics'], ['people', 'People'], ['programmes', 'Programmes']];
function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ''); }
function wordsOf(s) { return fold(s).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; }); }
function essayText(id) {
  var e = REAL_ESSAYS[id]; if (!e || !e.sections) return '';
  return e.sections.map(function (s) { return [s.h || ''].concat(s.p || []).join(' '); }).join(' ');
}
var SEARCH_INDEX = null;
function searchIndex() {
  if (SEARCH_INDEX) return SEARCH_INDEX;
  var items = [];
  PUBS.forEach(function (x) {
    var cat = x.kind === 'research' ? 'research' : x.kind === 'podcast' ? 'podcast' : x.kind === 'perspectives' ? 'perspectives' : 'publications';
    items.push({ key: 'p-' + x.id, cat: cat, pub: true, label: KIND[x.kind], title: x.title, desc: x.standfirst || '', people: authorNames(x), topics: x.topics, href: linkTo(x), body: x.real ? essayText(x.id) : '', sample: !x.real, iso: x.iso || '' });
  });
  TOPICS.forEach(function (t) {
    var n = PUBS.filter(function (x) { return x.topics.indexOf(t.id) > -1; }).length;
    items.push({ key: 't-' + t.id, cat: 'topics', label: 'Topic', title: t.label, desc: (TOPIC_DESCRIPTIONS[t.id] || '') + (n ? ' ' + n + (n === 1 ? ' piece.' : ' pieces.') : ''), topics: [t.id], href: '#topic-' + t.id });
  });
  PEOPLE.forEach(function (x) {
    items.push({ key: 'c-' + x.id, cat: 'people', label: 'Contributor', title: pname(x), desc: x.role, body: x.bio || '', topics: x.topics, href: personHref(x.id), sample: !x.real });
  });
  [!HELD['essay-competition-2026'] && ['essay-competition-2026', 'Across Borders, Unequal Futures', 'SIB° × YSP international youth essay competition, 2026.', ['international-affairs', 'inequality', 'youth']],
   ['ambassadors', 'Founding Ambassadors', 'Represent SIB° in your school or city.', ['youth', 'community']],
   ['chapters-start', 'Start a SIB° chapter', 'Bring SIB° conversations to your campus or community.', ['community', 'youth']],
   ['events', 'Events', 'Talks, workshops and gatherings.', ['community']],
   ['get-involved', 'Get involved', 'Write, edit, design, research or organise with SIB°.', ['youth']],
   ['research', 'SIB Research', 'Youth-led research on interconnected social issues.', []],
   ['podcast', 'The Bubble Podcast', 'Conversations about interconnected social issues.', []],
   ['review', 'The SIB Review', 'The SIB° print and digital journal.', ['culture']]
  ].filter(Boolean).forEach(function (r) { items.push({ key: 'g-' + r[0], cat: 'programmes', label: 'Programme', title: r[1], desc: r[2], topics: r[3], href: '#' + r[0] }); });
  items.forEach(function (it) {
    it.f = { title: fold(it.title), desc: fold(it.desc), people: fold(it.people), topics: fold((it.topics || []).map(function (t) { return T[t] ? T[t].label : t; }).join(' ')), body: fold(it.body) };
    it.w = wordsOf([it.title, it.desc, it.people, it.f.topics].join(' '));
  });
  return (SEARCH_INDEX = items);
}
// Edit distance, capped: returns max+1 as soon as it is clear the words are too far apart.
function editDist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var prev = [], cur, i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur = [i]; var low = i;
    for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < low) low = cur[j]; }
    if (low > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
var FIELD_WEIGHT = { title: 12, topics: 6, people: 6, desc: 4, body: 1 };
// Score one item for the query tokens. Every token must match somewhere (exactly, as a prefix, or within 1–2 typos).
function scoreItem(it, toks) {
  var total = 0, near = [];
  for (var k = 0; k < toks.length; k++) {
    var t = toks[k], best = 0;
    Object.keys(FIELD_WEIGHT).forEach(function (f) { var s = it.f[f]; if (s && s.indexOf(t) > -1) best = Math.max(best, FIELD_WEIGHT[f] * (f === 'title' && s.indexOf(t) === 0 ? 1.5 : 1)); });
    if (!best && t.length >= 4) {
      var max = t.length >= 7 ? 2 : 1;
      for (var w = 0; w < it.w.length; w++) {
        var word = it.w[w]; var cand = word.length > t.length ? word.slice(0, t.length) : word;
        if (editDist(t, cand, max) <= max) { best = it.f.title.indexOf(word) > -1 ? 9 : 3; near.push(word); break; }
      }
    }
    if (!best) return null;
    total += best;
  }
  return { score: total + (it.pub ? 1 : 0), near: near };
}
function runSearch(q, filter) {
  var toks = wordsOf(q).length ? wordsOf(q) : fold(q).trim() ? [fold(q).trim()] : [];
  var idx = searchIndex();
  if (!toks.length) return { toks: [], hits: idx.filter(function (it) { return (filter === 'all' ? it.cat === 'topics' || it.cat === 'programmes' : it.cat === filter || (filter === 'publications' && it.pub)); }).slice(0, filter === 'all' ? 9 : 40) };
  var hits = [];
  idx.forEach(function (it) {
    if (filter !== 'all' && it.cat !== filter && !(filter === 'publications' && it.pub)) return;
    var s = scoreItem(it, toks); if (s) hits.push(Object.assign({}, it, { score: s.score, near: s.near }));
  });
  hits.sort(function (a, b) { return b.score - a.score || (b.iso || '').localeCompare(a.iso || ''); });
  return { toks: toks, hits: hits };
}
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
// Wrap matched words in <mark>, ignoring accents and case.
function Hl(p) {
  var text = String(p.text || ''); var terms = (p.terms || []).filter(Boolean);
  if (!terms.length || !text) return text;
  var folded = fold(text); if (folded.length !== text.length) return text;
  var re = new RegExp(terms.map(escRe).sort(function (a, b) { return b.length - a.length; }).join('|'), 'g');
  var out = [], last = 0, m;
  while ((m = re.exec(folded))) { if (!m[0].length) { re.lastIndex++; continue; } if (m.index > last) out.push(text.slice(last, m.index)); out.push(h('mark', { key: m.index }, text.slice(m.index, m.index + m[0].length))); last = m.index + m[0].length; }
  out.push(text.slice(last));
  return h(F, null, out);
}
function snippet(body, terms) {
  var f = fold(body), at = -1;
  terms.forEach(function (t) { var i = f.indexOf(t); if (i > -1 && (at < 0 || i < at)) at = i; });
  if (at < 0) return '';
  var s = Math.max(0, at - 70), e = Math.min(body.length, at + 130);
  return (s > 0 ? '…' : '') + body.slice(s, e).trim() + (e < body.length ? '…' : '');
}
function setSearchParam(q) {
  try {
    var u = new URL(location.href);
    if (q == null) u.searchParams.delete('search'); else u.searchParams.set('search', q);
    history.replaceState(history.state, '', u.pathname + (u.searchParams.toString() ? '?' + u.searchParams.toString() : '') + u.hash);
  } catch (e) { }
}
function Search(p) {
  var _q = useState(p.initial || ''), q = _q[0], setQ = _q[1];
  var _f = useState('all'), filter = _f[0], setFilter = _f[1];
  var _c = useState(false), copied = _c[0], setCopied = _c[1];
  var inputRef = useRef(null);
  useEffect(function () { if (p.open) { setQ(p.initial || ''); setTimeout(function () { inputRef.current && inputRef.current.focus(); }, 30); } }, [p.open, p.initial]);
  useEffect(function () { if (p.open) setSearchParam(q.trim() ? q : ''); }, [q, p.open]);
  var res = useMemo(function () { return runSearch(q, filter); }, [q, filter]);
  var terms = res.toks.concat([].concat.apply([], res.hits.map(function (x) { return x.near || []; })));
  var related = useMemo(function () {
    if (!res.toks.length) return [];
    var c = {}, shown = {};
    res.hits.forEach(function (x) { if (x.cat === 'topics') shown[x.topics[0]] = 1; });
    res.hits.slice(0, 12).forEach(function (x) { (x.topics || []).forEach(function (t) { if (!shown[t] && T[t]) c[t] = (c[t] || 0) + 1; }); });
    return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 6);
  }, [res]);
  var counts = useMemo(function () { var c = {}; SEARCH_FILTERS.forEach(function (f) { c[f[0]] = runSearch(q, f[0]).hits.length; }); return c; }, [q]);
  function close() { setSearchParam(null); p.onClose(); }
  function share() {
    var u = location.origin + location.pathname + '?search=' + encodeURIComponent(q.trim());
    try { navigator.clipboard.writeText(u).then(function () { setCopied(true); setTimeout(function () { setCopied(false); }, 1800); }); } catch (e) { }
  }
  var title = h('span', { className: 'srch__title' }, h('span', { className: 'srch__kicker' }, 'SIB° / Discovery engine', h('kbd', { className: 'srch__kbd', title: 'Open search from anywhere' }, typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '') ? '⌘ K' : 'Ctrl K')), 'Search the Universe', h('span', { className: 'phead__dot', 'aria-hidden': 'true' }, '.'));
  return h(S.Modal, { open: p.open, onClose: close, title: title, size: 'wide', className: 'srch' },
    h('form', { role: 'search', className: 'srch__field', onSubmit: function (e) { e.preventDefault(); var a = document.querySelector('.srch__list a'); if (a) a.click(); } },
      h('label', { htmlFor: 'srch-q', className: 'sib-vh' }, 'Search SIB°'),
      h(S.Icon, { name: 'search', size: 24 }),
      h('input', { id: 'srch-q', ref: inputRef, type: 'search', value: q, autoComplete: 'off', spellCheck: false, placeholder: 'Search an issue, topic, person or publication…', onChange: function (e) { setQ(e.target.value); } }),
      q && h('button', { type: 'button', className: 'srch__clear', onClick: function () { setQ(''); inputRef.current && inputRef.current.focus(); } }, 'Clear')),
    h('div', { className: 'srch__filters', role: 'group', 'aria-label': 'Filter results' }, SEARCH_FILTERS.map(function (f) {
      return h('button', { key: f[0], type: 'button', className: 'srch__chip', 'aria-pressed': filter === f[0], onClick: function () { setFilter(f[0]); } }, f[1], res.toks.length > 0 && h('span', { className: 'srch__n' }, counts[f[0]]));
    })),
    h('div', { className: 'srch__bar' },
      h('p', { 'aria-live': 'polite' }, res.toks.length ? res.hits.length + (res.hits.length === 1 ? ' result' : ' results') + ' for “' + q.trim() + '”' : 'Explore SIB°'),
      res.toks.length > 0 && h('button', { type: 'button', className: 'srch__share', onClick: share }, copied ? 'Link copied' : 'Copy link to this search')),
    res.toks.length > 0 && res.hits.length === 0 ? h(S.EmptyState, { title: 'Nothing matches “' + q.trim() + '” yet.', body: filter !== 'all' ? 'Try All instead of one category, or another spelling.' : 'Try a topic name, a contributor, or a broader word.', action: { label: 'Browse all topics', href: '#topics' } }) :
      h('ol', { className: 'srch__list' }, res.hits.slice(0, 40).map(function (x) {
        var snip = res.toks.length && x.body && !res.toks.every(function (t) { return (x.f.title + ' ' + x.f.desc).indexOf(t) > -1; }) ? snippet(x.body, res.toks) : '';
        return h('li', { key: x.key }, h('a', { href: x.href, onClick: close, className: 'srch__hit' },
          h('span', { className: 'srch__cat' }, x.label, x.sample && h('span', { className: 'srch__sample' }, 'Sample'), x.people && h('span', { className: 'srch__by' }, h(Hl, { text: x.people, terms: terms }))),
          h('span', { className: 'srch__name' }, h(Hl, { text: x.title, terms: terms })),
          x.desc && h('span', { className: 'srch__desc' }, h(Hl, { text: x.desc, terms: terms })),
          snip && h('span', { className: 'srch__snip' }, h(Hl, { text: snip, terms: terms })),
          h(S.Icon, { name: 'arrow-up-right', size: 20, className: 'srch__arrow' })));
      })),
    related.length > 0 && h('div', { className: 'srch__related' }, h('p', { className: 'srch__kicker' }, 'Related topics'), h(TopicChips, { ids: related, label: 'Related topics' })));
}

// The 404 page: a bubble that has drifted out of the universe.
function NotFoundPage() {
  return h('section', { className: 'nf404', 'aria-labelledby': 'nf404-h' }, h(Wrap, null,
    h('div', { className: 'nf404__card' },
      h('div', { className: 'nf404__text' },
        h('p', { className: 'nf404__kicker' }, 'SIB° / Error 404'),
        h('p', { className: 'nf404__code', 'aria-hidden': 'true' }, '404', h('span', null, '.')),
        h('h1', { id: 'nf404-h', className: 'nf404__title' }, 'A disconnected bubble.'),
        h('p', { className: 'nf404__lede' }, 'This page seems to have drifted away from our universe. The link may be old, or the address mistyped.'),
        h('div', { className: 'nf404__actions' },
          h('a', { href: '#home', className: 'nf404__btn' }, 'Return to the bubble ', h(S.Icon, { name: 'arrow-up-right', size: 18 })),
          h('button', { type: 'button', className: 'nf404__ghost', onClick: function () { window.dispatchEvent(new CustomEvent('sib:search')); } }, h(S.Icon, { name: 'search', size: 18 }), ' Search the Universe')),
        h('p', { className: 'nf404__routes' }, 'Or float over to ', h('a', { href: '#publications' }, 'Publications'), ', ', h('a', { href: '#topics' }, 'Topics'), ' or ', h('a', { href: '#contact' }, 'Contact'), '.')),
      h('svg', { className: 'nf404__art', viewBox: '0 0 260 240', 'aria-hidden': 'true' },
        h('line', { x1: 168, y1: 92, x2: 205, y2: 62, stroke: 'var(--brand-ink)', strokeWidth: 4, strokeDasharray: '6 6' }),
        h('circle', { className: 'nf404__main', cx: 112, cy: 140, r: 82, fill: 'var(--brand-blue)', stroke: 'var(--brand-ink)', strokeWidth: 4, strokeDasharray: '10 7' }),
        h('circle', { className: 'nf404__moon', cx: 218, cy: 48, r: 28, fill: 'var(--brand-lilac, #C8B8FF)', stroke: 'var(--brand-ink)', strokeWidth: 4 })))));
}
/* ---------------- App shell ---------------- */
function getTheme() { try { return localStorage.getItem('sib-theme'); } catch (e) { return null; } }
// The page for a route. Rendered by each Next.js route (src/app).
function PageView(p) {
  var route = p.route || { page: 'not-found' };
  CUR = route;
  switch (route.page) {
    case 'home': return h(Home); case 'publications': return h(Publications); case 'research': return h(ResearchPage); case 'perspectives': return h(PerspectivesPage);
    case 'dialogues': return h(DialoguesPage); case 'review': return h(ReviewPage); case 'podcast': return h(PodcastPage); case 'topics': return h(TopicsPage);
    case 'topic': return h(TopicDetail, { id: route.id, key: route.id }); case 'article': return h(Article, { id: route.id, key: route.id });
    case 'episode': return h(Article, { id: route.id, key: route.id, episode: true }); case 'report': return h(Report, { id: route.id, key: route.id });
    case 'contributors': return h(Contributors); case 'contributor': return h(Profile, { id: route.id, key: route.id }); case 'our-work': return h(OurWork);
    case 'events': return h(Events); case 'about': return h(About); case 'get-involved': return h(GetInvolved); case 'privacy': case 'ambassador-terms': case 'ambassador-tracking-policy': case 'chapter-terms': return h(PolicyPage, { id: route.page, key: route.page });
    case 'standards': return h(Standards);
    case 'impact': return h(Impact); case 'contact': return h(Contact); case 'partners': return h(Partners); case 'essay-competition-2026': return h(Competition); case 'ambassadors': return h(Ambassadors); case 'chapters-start': return h(Chapters);
    default: return h(NotFoundPage);
  }
}
// What the full-screen menu shows besides the six sections: the open competition when it is live,
// otherwise the newest real publication; the six busiest topics; and two short columns.
function menuContent() {
  var latest = byDate(PUBS.filter(function (x) { return x.real; }))[0] || byDate(PUBS)[0];
  var featured = !HELD['essay-competition-2026'] ? { kicker: 'Featured / Open call', title: 'Across Borders, Unequal Futures.', meta: 'SIB° × YSP international youth essay competition', label: 'Enter the competition', href: '#essay-competition-2026' }
    : latest ? { kicker: 'Featured / Latest ' + KIND[latest.kind].toLowerCase(), title: latest.title, meta: metaLine(latest), label: 'Read now', href: linkTo(latest) } : null;
  var counts = TOPICS.map(function (t) { return { t: t, n: PUBS.filter(function (x) { return x.topics.indexOf(t.id) > -1; }).length }; }).sort(function (a, b) { return b.n - a.n; });
  return {
    featured: featured,
    topics: counts.slice(0, 6).map(function (c) { return { label: c.t.label, href: '#topic-' + c.t.id, count: c.n || null }; }).concat([{ label: 'All 16 topics', href: '#topics' }]),
    groups: [
      { title: 'Participate', links: [{ label: 'Write for SIB°', href: 'mailto:' + CONTACT.submissions + '?subject=' + encodeURIComponent('Pitch for SIB°') }, { label: 'Join the team', href: '#get-involved' }, { label: 'Our partners', href: '#partners' }, { label: 'Events', href: '#events' }] },
      { title: 'Institution', links: [{ label: 'About SIB°', href: '#about' }, { label: 'Editorial standards', href: '#standards' }, { label: 'Contact', href: '#contact' }] }]
  };
}
// Header, footer, search and cursor around every page. Rendered once by the root layout.
function Shell(p) {
  var route = p.route || { page: 'not-found' };
  var _s = useState(false), search = _s[0], setSearch = _s[1];
  var _sq = useState(''), searchInit = _sq[0], setSearchInit = _sq[1];
  var _t = useState(null), theme = _t[0], setTheme = _t[1];
  useEffect(function () {
    // ?search=… opens the search with that query, so a search can be shared as a link.
    try { var q0 = new URLSearchParams(location.search).get('search'); if (q0 != null) { setSearchInit(q0); setSearch(true); } } catch (e) { }
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); setSearchInit(''); setSearch(function (o) { return !o; }); }
      else if (e.key === '/' && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') && !(e.target && e.target.isContentEditable)) { e.preventDefault(); setSearchInit(''); setSearch(true); }
    }
    function ev(e) { setSearchInit((e.detail && e.detail.q) || ''); setSearch(true); }
    document.addEventListener('keydown', key);
    window.addEventListener('sib:search', ev);
    return function () { document.removeEventListener('keydown', key); window.removeEventListener('sib:search', ev); };
  }, []);
  useEffect(function () {
    // The inline script in the layout set data-theme before paint; adopt it.
    setTheme(document.documentElement.getAttribute('data-theme') || getTheme() || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    function toSubscribe() {
      if (location.hash !== '#subscribe') return;
      var el = document.getElementById('subscribe'); if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var inp = el.querySelector('input'); if (inp) setTimeout(function () { inp.focus(); }, 400);
    }
    toSubscribe();
    window.addEventListener('hashchange', toSubscribe);
    function pt(e) { document.documentElement.style.setProperty('--vt-x', e.clientX + 'px'); document.documentElement.style.setProperty('--vt-y', e.clientY + 'px'); }
    document.addEventListener('pointerdown', pt, true);
    return function () { window.removeEventListener('hashchange', toSubscribe); document.removeEventListener('pointerdown', pt, true); };
  }, []);
  useEffect(function () { if (theme) document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  var current = SECTION_OF[route.page] || route.page;
  var menu = useMemo(menuContent, []);
  return h(F, null,
    h(S.SiteHeader, { nav: NAV.map(function (n) { return { label: n[1], href: '#' + n[0], current: current === n[0] }; }), secondary: SECONDARY.map(function (n) { return { label: n[1], href: '#' + n[0] }; }),
      onSearch: function () { setSearchInit(''); setSearch(true); }, routeKey: route.page + ':' + (route.id || ''), featured: menu.featured, menuTopics: menu.topics, menuGroups: menu.groups, tagline: 'Stay curious. Stay informed.', joinHref: '#get-involved', onToggleTheme: function () { var n = theme === 'dark' ? 'light' : 'dark'; setTheme(n); try { localStorage.setItem('sib-theme', n); } catch (e) { } }, dark: theme === 'dark', subscribeHref: '#subscribe', homeHref: '#home', skipHref: '#main' }),
    h('main', { id: 'main', tabIndex: -1, className: 'main', 'data-page': route.page }, p.children),
    h('div', { id: 'subscribe' }, h(S.Footer, { legal: '© ' + new Date().getFullYear() + ' Social Issues Bubble (SIB°).',
      newsletterDesc: 'New essays, research and curations from SIB°, delivered by Substack.',
      columns: [
        { title: 'Explore', links: [{ label: 'Publications', href: '#publications' }, { label: 'Perspectives', href: '#perspectives' }, { label: 'Topics', href: '#topics' }, { label: 'Research', href: '#research' }, { label: 'Dialogues', href: '#dialogues' }, { label: 'The SIB Review', href: '#review' }, { label: 'Podcast', href: '#podcast' }] },
        { title: 'Participate', links: [{ label: 'Write for SIB°', href: 'mailto:' + CONTACT.submissions + '?subject=' + encodeURIComponent('Pitch for SIB°') }].concat(HELD['essay-competition-2026'] ? [] : [{ label: 'Competitions', href: '#essay-competition-2026' }]).concat([{ label: 'Join the team', href: '#get-involved' }, { label: 'Founding Ambassadors', href: '#ambassadors' }, { label: 'Start a chapter', href: '#chapters-start' }, { label: 'Our partners', href: '#partners' }, { label: 'Events', href: '#events' }]) },
        { title: 'Institution', links: [{ label: 'About us', href: '#about' }, { label: 'Our work', href: '#our-work' }, { label: 'Our Team', href: '#contributors' }, { label: 'Editorial standards', href: '#standards' }, { label: 'Impact & transparency', href: '#impact' }, { label: 'Privacy policy', href: '#privacy' }, { label: 'Contact', href: '#contact' }] }],
      social: [{ label: 'Instagram', href: 'https://www.instagram.com/socialissuesbubble/' }, { label: 'TikTok', href: 'https://www.tiktok.com/@socialissuesbubble' }, { label: 'LinkedIn', href: SOCIAL.linkedin }, { label: 'Substack', href: SUBSTACK }, { label: 'Email', href: 'mailto:' + EMAIL }] })),
    h(Search, { open: search, initial: searchInit, onClose: function () { setSearch(false); } }),
    h(S.BubbleCursor, null));
}

var OVERLAP_SVG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 420"><rect width="500" height="420" fill="#3155FF"/><g stroke="#111111" stroke-width="4"><circle cx="196" cy="168" r="110" fill="#C8B8FF"/><circle cx="318" cy="176" r="100" fill="#DFFF52"/><circle cx="252" cy="290" r="96" fill="#FF4D42"/></g><circle cx="256" cy="218" r="34" fill="#111111" stroke="#DFFF52" stroke-width="8"/></svg>');

__exports.Shell = Shell;
__exports.PageView = PageView;
})();

export var Shell = __exports.Shell;
export var PageView = __exports.PageView;

