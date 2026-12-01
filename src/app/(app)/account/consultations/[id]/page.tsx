import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { ConsultationDetail } from '@/components/account/portal/PortalPages';
import { consultations } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return consultations.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = consultations.find((x) => x.id === id);
  return buildMetadata({
    title: r ? r.title : 'Consultations',
    description: 'A record in your Autonomic Coaching client area.',
    path: `/account/consultations/${id}`,
    isPrivate: true,
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!consultations.some((x) => x.id === id)) notFound();
  return (
    <RequireSession>
      <ConsultationDetail id={id} />
    </RequireSession>
  );
}
