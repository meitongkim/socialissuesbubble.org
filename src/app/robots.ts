import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';

/**
 * /robots.txt. Production allows everything; preview deployments (VERCEL_ENV=preview)
 * ask search engines to stay away so drafts never compete with the real site.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : true;
  if (!isProduction) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
