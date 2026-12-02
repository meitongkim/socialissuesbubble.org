import SitePage from '../components/SitePage';
import BubblePortal from '../components/portal/BubblePortal';
import { pageMetadata } from '../lib/seo';

export const metadata = pageMetadata('home');

export default function HomePage() {
  return (
    <>
      <BubblePortal />
      <SitePage route={{ page: 'home' }} />
    </>
  );
}
