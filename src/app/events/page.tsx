import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('events');

export default function Page() {
  return <SitePage route={{ page: 'events' }} />;
}
