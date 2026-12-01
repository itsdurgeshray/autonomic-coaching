import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { PrescriptionDetail } from '@/components/account/portal/PortalPages';
import { prescriptions } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return prescriptions.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = prescriptions.find((x) => x.id === id);
  return buildMetadata({
    title: r ? r.title : 'Prescriptions',
    description: 'A record in your Autonomic Coaching client area.',
    path: `/account/prescriptions/${id}`,
    isPrivate: true,
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!prescriptions.some((x) => x.id === id)) notFound();
  return (
    <RequireSession>
      <PrescriptionDetail id={id} />
    </RequireSession>
  );
}
