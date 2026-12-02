import SitePage from '../../components/SitePage';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('chapter-terms');

export default function Page() {
  return <SitePage route={{ page: 'chapter-terms' }} />;
}
