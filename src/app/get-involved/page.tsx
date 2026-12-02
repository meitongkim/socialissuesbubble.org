import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('get-involved');

export default function Page() {
  return <SitePage route={{ page: 'get-involved' }} />;
}
