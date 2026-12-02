import type { MetadataRoute } from 'next';
import { PEOPLE, PUBS, TOPICS } from '../content/catalog';
import { isHeld, routeToPath, STATIC_PAGES, type PageName } from '../lib/routes';
import { SITE_URL } from '../lib/site';

/** /sitemap.xml — every public page, built from the same tables as the site. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const newest = PUBS.reduce((d, p) => (p.iso && p.iso > d ? p.iso : d), '');
  const url = (path: string) => SITE_URL + (path === '/' ? '' : path);
  const pages: MetadataRoute.Sitemap = Object.entries(STATIC_PAGES)
    .filter(([name]) => !isHeld(name as PageName))
    .map(([name, s]) => ({
      url: url(s.path),
      lastModified: ['home', 'publications', 'perspectives', 'topics'].includes(name) && newest ? new Date(newest) : now,
      changeFrequency: name === 'home' ? 'weekly' : 'monthly',
      priority: s.priority,
    }));
  const pubs: MetadataRoute.Sitemap = PUBS.map((p) => ({
    url: url(routeToPath({ page: p.kind === 'research' ? 'report' : p.kind === 'podcast' ? 'episode' : 'article', id: p.id })),
    lastModified: p.iso ? new Date(p.iso) : now,
    changeFrequency: 'yearly',
    priority: 0.8,
  }));
  const topics: MetadataRoute.Sitemap = TOPICS.map((t) => ({ url: url(routeToPath({ page: 'topic', id: t.id })), lastModified: now, changeFrequency: 'weekly', priority: 0.6 }));
  const people: MetadataRoute.Sitemap = PEOPLE.map((p) => ({ url: url(routeToPath({ page: 'contributor', id: p.id })), lastModified: now, changeFrequency: 'monthly', priority: 0.4 }));
  return [...pages, ...pubs, ...topics, ...people];
}
