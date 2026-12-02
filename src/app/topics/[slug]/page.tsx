import { notFound } from 'next/navigation';
import SitePage from '../../../components/SitePage';
import { T, TOPICS } from '../../../content/catalog';
import { topicMetadata } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

/** Every page is built ahead of time; unknown slugs are 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return topicMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!(T[slug])) notFound();
  return <SitePage route={{ page: 'topic', id: slug }} />;
}
