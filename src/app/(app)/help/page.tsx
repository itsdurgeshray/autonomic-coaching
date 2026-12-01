import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { HelpCenter } from '@/components/account/portal/PortalPages';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Help center',
  description: 'Your help center in the Autonomic Coaching client area.',
  path: '/help',
  isPrivate: true,
});

export default function Page() {
  return (
    <RequireSession>
      <HelpCenter />
    </RequireSession>
  );
}
