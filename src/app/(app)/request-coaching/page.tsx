import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthShell } from '@/components/account/AuthShell';
import { BrandMark } from '@/components/account/BrandMark';
import { RequestCoachingFlow } from '@/components/account/RequestCoachingFlow';
import { requestCoaching } from '@/content/requestCoaching';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Request Coaching',
  description:
    'Request one-to-one coaching with Justin in three short steps. About 3 minutes, no test results needed.',
  path: '/request-coaching',
});

export default function RequestCoachingPage() {
  return (
    <AuthShell
      media={requestCoaching.media}
      caption={requestCoaching.caption}
      isBandHidden
      header={<BrandMark name={site.name} />}
    >
      <Suspense>
        <RequestCoachingFlow />
      </Suspense>
    </AuthShell>
  );
}
