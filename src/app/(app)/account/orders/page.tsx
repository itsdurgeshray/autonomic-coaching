import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { OrdersList } from '@/components/account/portal/PortalPages';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Orders',
  description: 'Your orders in the Autonomic Coaching client area.',
  path: '/account/orders',
  isPrivate: true,
});

export default function Page() {
  return (
    <RequireSession>
      <OrdersList />
    </RequireSession>
  );
}
