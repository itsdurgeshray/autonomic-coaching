import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { PrescriptionsList } from '@/components/account/portal/PortalPages';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Prescriptions',
  description: 'Your prescriptions in the Autonomic Coaching client area.',
  path: '/account/prescriptions',
  isPrivate: true,
});

export default function Page() {
  return (
    <RequireSession>
      <PrescriptionsList />
    </RequireSession>
  );
}
