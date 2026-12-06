/**
 * Routing for the SIB° site.
 *
 * The original prototype used hash routes (`#about`, `#article-grammar-of-power`).
 * This file maps those names to real URLs, so the design-system code can keep
 * writing `href: '#about'` and visitors still land on `/about`. Old shared
 * links that use a hash are redirected by <SiteShell>.
 */
import { PB, P, T } from '../content/catalog';
import { PREVIEW } from './site';

export type PageName =
  | 'home' | 'publications' | 'research' | 'perspectives' | 'dialogues' | 'review' | 'podcast'
  | 'topics' | 'contributors' | 'our-work' | 'events' | 'about' | 'get-involved' | 'standards'
  | 'impact' | 'contact' | 'partners' | 'essay-competition-2026' | 'ambassadors' | 'chapters-start'
  | 'privacy' | 'ambassador-terms' | 'ambassador-tracking-policy' | 'chapter-terms'
  | 'topic' | 'article' | 'report' | 'episode' | 'contributor' | 'not-found';

export interface Route {
  page: PageName;
  /** Item id for detail pages (topic id, publication id or `contributor-<slug>`). */
  id?: string;
}

/** Pages that are not ready for the public site. They are built only when NEXT_PUBLIC_SIB_PREVIEW=true. */
export const HELD_PAGES: ReadonlyArray<PageName> = ['essay-competition-2026'];

export function isHeld(page: PageName): boolean {
  return !PREVIEW && HELD_PAGES.includes(page);
}

/** Every page that has its own fixed URL, with the metadata search engines and link previews use. */
export const STATIC_PAGES: Record<string, { path: string; title: string; description: string; priority: number }> = {
  home: { path: '/', title: '', description: '', priority: 1 },
  publications: { path: '/publications', title: 'Publications', description: 'Research, essays, conversations, a magazine and a podcast. Five ways of looking at the same connected world.', priority: 0.9 },
  perspectives: { path: '/perspectives', title: 'Perspectives', description: 'Essays that start from a person, not a position: longform reflections at the intersection of lived experience and structural critique.', priority: 0.9 },
  research: { path: '/research', title: 'Research', description: 'Structured, evidence-led briefs and explainers. Every finding carries its source, its method and its limits.', priority: 0.7 },
  dialogues: { path: '/dialogues', title: 'Dialogues', description: 'Interviews, roundtables and transcripts. We print the question as well as the answer.', priority: 0.6 },
  review: { path: '/review', title: 'The SIB Review', description: 'A curated digital magazine. Each issue takes one idea and follows it across every topic, with its own art direction.', priority: 0.6 },
  podcast: { path: '/podcast', title: 'The Bubble Podcast', description: 'Audio-first conversations about the issues that won’t stay in their lanes, planned for Spotify and YouTube.', priority: 0.6 },
  topics: { path: '/topics', title: 'Topics', description: '16 issues, one map. Each topic page gathers every publication tagged with it and shows the topics it connects to.', priority: 0.8 },
  contributors: { path: '/contributors', title: 'Contributors', description: 'The core team, writers and editors behind SIB°.', priority: 0.6 },
  'our-work': { path: '/our-work', title: 'Our work', description: 'Social Issues Bubble works across formats and platforms to meet people where they are.', priority: 0.6 },
  events: { path: '/events', title: 'Events', description: 'Workshops, talks and co-hosted virtual events from Social Issues Bubble.', priority: 0.5 },
  about: { path: '/about', title: 'About', description: 'A youth-led, awareness-driven platform unpacking social stigmas, amplifying underrepresented voices and cultivating spaces for thoughtful, critical conversation.', priority: 0.8 },
  'get-involved': { path: '/get-involved', title: 'Get involved', description: 'Volunteer with SIB°. Flexible, remote roles in research, writing, design, translation, social media, outreach and community care.', priority: 0.7 },
  ambassadors: { path: '/ambassadors', title: 'Founding Ambassador Programme', description: 'Ambassador applications are open on a rolling basis: a 12-week volunteer role connecting local perspectives and communities with SIB’s journalism and discussions.', priority: 0.7 },
  'chapters-start': { path: '/chapters-start', title: 'Start a Chapter', description: 'Bring Social Issues Bubble to your campus or city. Apply to organise a chapter: interview, a 30-day organising trial, then a 90-day provisional period before recognition.', priority: 0.7 },
  'essay-competition-2026': { path: '/essay-competition-2026', title: 'SIB × YSP International Youth Essay Competition 2026', description: 'Explore six international essay prompts on social justice and sustainability. Entries run from 1–31 December 2026; results announced 15 January 2027.', priority: 0.7 },
  standards: { path: '/standards', title: 'Editorial standards', description: 'A plain-language summary of how SIB° decides what to publish: accuracy, dialogue, corrections and privacy.', priority: 0.4 },
  impact: { path: '/impact', title: 'Impact & transparency', description: 'What SIB° will report about its reach and funding, and how. We publish numbers only once they have been checked.', priority: 0.4 },
  partners: { path: '/partners', title: 'Our Partners', description: 'The organisations Social Issues Bubble works with, and how to propose a collaboration.', priority: 0.6 },
  contact: { path: '/contact', title: 'Contact', description: 'Pitches, corrections, partnerships or questions. Every Social Issues Bubble contact address in one place.', priority: 0.5 },
  privacy: { path: '/privacy', title: 'Privacy notice', description: 'How Social Issues Bubble handles personal information.', priority: 0.3 },
  'ambassador-terms': { path: '/ambassador-terms', title: 'Founding Ambassador Programme: Programme Terms', description: 'The terms of SIB°’s Founding Ambassador Programme.', priority: 0.3 },
  'ambassador-tracking-policy': { path: '/ambassador-tracking-policy', title: 'Ambassador tracking and verification policy', description: 'How SIB° tracks and verifies ambassador activity.', priority: 0.3 },
  'chapter-terms': { path: '/chapter-terms', title: 'Chapter terms and charter summary', description: 'The terms every SIB° chapter agrees to.', priority: 0.3 },
};

/** Detail routes: the old hash prefix, the URL prefix and the table that says which ids exist. */
const DETAIL = {
  topic: { base: '/topics', has: (id: string) => Boolean(T[id]) },
  article: { base: '/articles', has: (id: string) => Boolean(PB[id]) },
  report: { base: '/research', has: (id: string) => Boolean(PB[id] && PB[id].kind === 'research') },
  episode: { base: '/podcast', has: (id: string) => Boolean(PB[id] && PB[id].kind === 'podcast') },
  contributor: { base: '/contributors', has: (id: string) => Boolean(P['contributor-' + id]) },
} as const;
type DetailKind = keyof typeof DETAIL;

/** URL for a route. */
export function routeToPath(route: Route): string {
  if (route.page in DETAIL && route.id) {
    const d = DETAIL[route.page as DetailKind];
    const slug = route.page === 'contributor' ? route.id.replace(/^contributor-/, '') : route.id;
    return d.base + '/' + encodeURIComponent(slug);
  }
  return STATIC_PAGES[route.page]?.path ?? '/';
}

/** Route for a URL path, or null if no page lives there. */
export function pathToRoute(pathname: string): Route | null {
  const clean = decodeURIComponent((pathname || '/').replace(/\/+$/, '')) || '/';
  if (clean === '/') return { page: 'home' };
  for (const [name, s] of Object.entries(STATIC_PAGES)) {
    if (s.path === clean) return isHeld(name as PageName) ? null : { page: name as PageName };
  }
  const m = /^\/([^/]+)\/([^/]+)$/.exec(clean);
  if (m) {
    for (const [kind, d] of Object.entries(DETAIL) as [DetailKind, (typeof DETAIL)[DetailKind]][]) {
      if (d.base === '/' + m[1] && d.has(m[2])) {
        return { page: kind, id: kind === 'contributor' ? 'contributor-' + m[2] : m[2] };
      }
    }
  }
  return null;
}

/**
 * The old hash name (`about`, `topic-climate`) as a URL, or null if the name is
 * not a page (then it is an in-page anchor such as `#team` and stays as it is).
 */
export function hashNameToPath(name: string): string | null {
  if (!name) return null;
  if (name === 'home') return '/';
  if (STATIC_PAGES[name]) return STATIC_PAGES[name].path;
  const m = /^(topic|article|report|episode|contributor)-(.+)$/.exec(name);
  if (m) {
    const kind = m[1] as DetailKind;
    if (DETAIL[kind].has(m[2])) return routeToPath({ page: kind, id: kind === 'contributor' ? 'contributor-' + m[2] : m[2] });
  }
  return null;
}

/** Turns `#about` into `/about`; leaves real URLs, mail links and in-page anchors alone. */
export function resolveHref(href: string): string {
  if (typeof href !== 'string' || href.charAt(0) !== '#') return href;
  return hashNameToPath(href.slice(1)) ?? href;
}

/** Which top-level navigation item a route belongs to (for the header's current state). */
export const SECTION_OF: Partial<Record<PageName, PageName>> = {
  ambassadors: 'get-involved', 'chapters-start': 'get-involved', article: 'perspectives', dialogues: 'publications',
  report: 'research', episode: 'podcast', topic: 'topics', contributor: 'contributors',
};
