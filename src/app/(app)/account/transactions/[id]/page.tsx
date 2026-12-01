import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RequireSession } from '@/components/account/RequireSession';
import { TransactionDetail } from '@/components/account/portal/PortalPages';
import { transactions } from '@/content/portal';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return transactions.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = transactions.find((x) => x.id === id);
  return buildMetadata({
    title: r ? r.description : 'Transactions',
    description: 'A record in your Autonomic Coaching client area.',
    path: `/account/transactions/${id}`,
    isPrivate: true,
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!transactions.some((x) => x.id === id)) notFound();
  return (
    <RequireSession>
      <TransactionDetail id={id} />
    </RequireSession>
  );
}
