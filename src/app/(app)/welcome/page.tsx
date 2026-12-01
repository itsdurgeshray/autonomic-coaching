import type { Metadata } from 'next';
import { RequireSession } from '@/components/account/RequireSession';
import { WelcomeScreen } from '@/components/account/WelcomeScreen';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Your journey has begun',
  description:
    'You’re in. Start your health assessment, then meet Justin on a free discovery call.',
  path: '/welcome',
  isPrivate: true,
});

export default function WelcomePage() {
  return (
    <RequireSession>
      <WelcomeScreen brand={site.name} />
    </RequireSession>
  );
}
