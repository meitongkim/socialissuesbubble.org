import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('standards');

export default function Page() {
  return <SitePage route={{ page: 'standards' }} />;
}
