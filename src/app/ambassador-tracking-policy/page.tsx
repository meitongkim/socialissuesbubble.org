import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('ambassador-tracking-policy');

export default function Page() {
  return <SitePage route={{ page: 'ambassador-tracking-policy' }} />;
}
