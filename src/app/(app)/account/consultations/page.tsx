import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { ConsultationsList } from '@/components/account/portal/PortalPages';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Consultations',
  description: 'Your consultations in the Autonomic Coaching client area.',
  path: '/account/consultations',
  isPrivate: true,
});

export default function Page() {
  return (
    <RequireSession>
      <ConsultationsList />
    </RequireSession>
  );
}
