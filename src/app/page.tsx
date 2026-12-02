import SitePage from '../components/SitePage';
import { pageMetadata } from '../lib/seo';

export const metadata = pageMetadata('home');

export default function HomePage() {
  return <SitePage route={{ page: 'home' }} />;
}
