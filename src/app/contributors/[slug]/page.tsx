import { notFound } from 'next/navigation';
import SitePage from '../../../components/SitePage';
import { P, PEOPLE } from '../../../content/catalog';
import { contributorMetadata } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

/** Every page is built ahead of time; unknown slugs are 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PEOPLE.map((p) => ({ slug: p.id.replace(/^contributor-/, '') }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return contributorMetadata('contributor-' + slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!(P['contributor-' + slug])) notFound();
  return <SitePage route={{ page: 'contributor', id: 'contributor-' + slug }} />;
}
