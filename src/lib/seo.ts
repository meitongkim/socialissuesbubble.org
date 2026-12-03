import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { P, PB, PUBS, T } from '../content/catalog';
import { POLICIES } from '../content/library';
import { TOPIC_DESCRIPTIONS } from '../content/topic-descriptions';
import ART from '../content/art-manifest.json';
import { routeToPath, STATIC_PAGES, type Route } from './routes';
import { SITE_DESCRIPTION, SITE_NAME } from './site';

const DEFAULT_OG = { url: '/og/default.png', width: 1200, height: 630, alt: 'Social Issues Bubble (SIB°): social issues don’t exist in isolation.' };

/** A per-page share image if one was generated (public/og/<id>.jpg), else the site default. */
function ogImage(id?: string, alt?: string) {
  // Supplied 16:9 artwork wins (public/art/<id>-16x9.*, cropped to 1200×630 by scripts/art.mjs).
  const supplied = id ? (ART as Record<string, { '16x9'?: { og?: string; alt?: string } }>)[id]?.['16x9'] : undefined;
  if (supplied?.og) return { url: supplied.og, width: 1200, height: 630, alt: alt || supplied.alt || '' };
  if (id && fs.existsSync(path.join(process.cwd(), 'public', 'og', id + '.jpg'))) {
    return { url: `/og/${id}.jpg`, width: 1200, height: 630, alt: alt || '' };
  }
  return DEFAULT_OG;
}

function build(route: Route, title: string | undefined, description: string, extra: Partial<Metadata> = {}, image = DEFAULT_OG): Metadata {
  const url = routeToPath(route);
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} (SIB°)`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: fullTitle, description, siteName: SITE_NAME, locale: 'en_GB', images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
    ...extra,
  };
}

/** Metadata for a fixed page (about, contact, …). */
export function pageMetadata(name: keyof typeof STATIC_PAGES): Metadata {
  const s = STATIC_PAGES[name];
  if (POLICIES[name as string]) {
    const d = POLICIES[name as string];
    return build({ page: name as Route['page'] }, d.title, s.description);
  }
  return build({ page: name as Route['page'] }, s.title || undefined, s.description || SITE_DESCRIPTION);
}

export function articleMetadata(id: string, page: 'article' | 'report' | 'episode' = 'article'): Metadata {
  const p = PB[id];
  if (!p) return {};
  const authors = (p.authors || [p.author]).map((a) => P[a]?.name).filter(Boolean) as string[];
  const description = p.standfirst || `${p.title}, from Social Issues Bubble.`;
  const meta = build({ page, id }, p.title, description, {}, ogImage(id, p.title));
  meta.openGraph = { ...meta.openGraph, type: 'article', publishedTime: p.iso, authors, tags: p.topics.map((t) => T[t]?.label).filter(Boolean) as string[] };
  meta.authors = authors.map((name) => ({ name }));
  return meta;
}

export function topicMetadata(id: string): Metadata {
  const t = T[id];
  if (!t) return {};
  const n = PUBS.filter((p) => p.topics.includes(id)).length;
  const description = `${TOPIC_DESCRIPTIONS[id] || ''} ${n} ${n === 1 ? 'publication' : 'publications'} on ${t.label.toLowerCase()} from Social Issues Bubble, and the topics it connects to.`.trim();
  return build({ page: 'topic', id }, `${t.label} · Topics`, description);
}

export function contributorMetadata(id: string): Metadata {
  const c = P[id];
  if (!c) return {};
  return build({ page: 'contributor', id }, c.name, `${c.name}, ${c.role} at Social Issues Bubble. ${c.bio}`.slice(0, 300));
}
