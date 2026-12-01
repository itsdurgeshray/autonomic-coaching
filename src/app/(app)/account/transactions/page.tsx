import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { TransactionsList } from '@/components/account/portal/PortalPages';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Transactions',
  description: 'Your transactions in the Autonomic Coaching client area.',
  path: '/account/transactions',
  isPrivate: true,
});

export default function Page() {
  return (
    <RequireSession>
      <TransactionsList />
    </RequireSession>
  );
}
