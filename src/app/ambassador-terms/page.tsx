import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('ambassador-terms');

export default function Page() {
  return <SitePage route={{ page: 'ambassador-terms' }} />;
}
