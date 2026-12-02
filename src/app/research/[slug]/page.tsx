import { notFound } from 'next/navigation';
import SitePage from '../../../components/SitePage';
import { PB, PUBS } from '../../../content/catalog';
import { articleMetadata } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

/** Every page is built ahead of time; unknown slugs are 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PUBS.filter((p) => p.kind === 'research').map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return articleMetadata(slug, 'report');
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!(PB[slug] && PB[slug].kind === 'research')) notFound();
  return <SitePage route={{ page: 'report', id: slug }} />;
}
