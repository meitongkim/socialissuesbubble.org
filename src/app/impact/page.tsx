import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('impact');

export default function Page() {
  return <SitePage route={{ page: 'impact' }} />;
}
