import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { OrderDetail } from '@/components/account/portal/PortalPages';
import { orders } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return orders.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = orders.find((x) => x.id === id);
  return buildMetadata({
    title: r ? `Order ${r.id}` : 'Orders',
    description: 'A record in your Autonomic Coaching client area.',
    path: `/account/orders/${id}`,
    isPrivate: true,
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!orders.some((x) => x.id === id)) notFound();
  return (
    <RequireSession>
      <OrderDetail id={id} />
    </RequireSession>
  );
}
