import type { Metadata } from 'next';
import SitePage from '../components/SitePage';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page has floated out of the bubble.',
  robots: { index: false, follow: true },
};

/** Shown for any URL without a page (served with a 404 status). */
export default function NotFound() {
  return <SitePage route={{ page: 'not-found' }} />;
}
