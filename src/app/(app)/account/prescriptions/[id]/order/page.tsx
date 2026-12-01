import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { OrderTreatment } from '@/components/account/portal/PortalPages';
import { prescriptions } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = buildMetadata({
  title: 'Order treatment',
  description: 'Order this month’s treatment from your prescription.',
  path: '/account/prescriptions',
  isPrivate: true,
});

export function generateStaticParams() {
  return prescriptions.filter((p) => p.order).map((p) => ({ id: p.id }));
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!prescriptions.find((p) => p.id === id)?.order) notFound();
  return (
    <RequireSession>
      <OrderTreatment id={id} />
    </RequireSession>
  );
}
