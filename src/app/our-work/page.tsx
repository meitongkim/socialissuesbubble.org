import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('our-work');

export default function Page() {
  return <SitePage route={{ page: 'our-work' }} />;
}
