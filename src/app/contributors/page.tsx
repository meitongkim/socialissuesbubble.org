import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('contributors');

export default function Page() {
  return <SitePage route={{ page: 'contributors' }} />;
}
