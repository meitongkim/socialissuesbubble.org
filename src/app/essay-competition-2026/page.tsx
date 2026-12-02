import { notFound } from 'next/navigation';
import SitePage from '../../components/SitePage';
import { isHeld } from '../../lib/routes';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('essay-competition-2026');
// Dates and application status on this page depend on today's date: refresh every five minutes.
export const revalidate = 300;

export default function Page() {
  // Held back from the public site until its open items are resolved (see README).
  if (isHeld('essay-competition-2026')) notFound();
  return <SitePage route={{ page: 'essay-competition-2026' }} />;
}
