import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { HelpArticlePage } from '@/components/account/portal/PortalPages';
import { helpArticles } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return helpArticles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = helpArticles.find((x) => x.slug === slug);
  return buildMetadata({
    title: r ? r.title : 'Help center',
    description: 'A record in your Autonomic Coaching client area.',
    path: `/help/${slug}`,
    isPrivate: true,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!helpArticles.some((x) => x.slug === slug)) notFound();
  return (
    <RequireSession>
      <HelpArticlePage slug={slug} />
    </RequireSession>
  );
}
