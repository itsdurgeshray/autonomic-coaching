import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { WellnessReport } from '@/components/account/WellnessReport';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Your wellness report',
  description: 'Your health assessment, system by system, with the areas to focus on first.',
  path: '/report',
  isPrivate: true,
});

export default function ReportPage() {
  return (
    <RequireSession>
      <WellnessReport />
    </RequireSession>
  );
}
