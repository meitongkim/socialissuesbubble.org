import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('ambassadors');
// Dates and application status on this page depend on today's date: refresh every five minutes.
export const revalidate = 300;

export default function Page() {
  return <SitePage route={{ page: 'ambassadors' }} />;
}
