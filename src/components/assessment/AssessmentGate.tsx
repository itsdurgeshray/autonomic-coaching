'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AssessmentApp } from '@/components/assessment/AssessmentApp';
import { FlowShell } from '@/components/account/FlowShell';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { journeySteps } from '@/content/account';
import { hasAssessmentConsent, useAccount } from '@/lib/account/store';

export type AssessmentGateProps = { brand: string };

/** The health assessment opens once Request Coaching has qualified the lead. It is optional and never blocks booking. */
export function AssessmentGate({ brand }: AssessmentGateProps) {
  const router = useRouter();
  const { intake, profile, isReady } = useAccount();
  const isQualified = intake.status === 'qualified';
  /* The two consents are given after booking the discovery call before the assessment opens */
  const detour = isQualified && !hasAssessmentConsent(profile) ? '/book' : null;
  useEffect(() => {
    if (isReady && detour) router.replace(detour);
  }, [isReady, detour, router]);
  if (isQualified) return detour ? null : <AssessmentApp />;
  const isNotReady = intake.status === 'not-ready';
  return (
    <FlowShell
      brand={brand}
      steps={journeySteps}
      currentId="assessment"
      exit={{ label: 'Go to my account', href: '/account' }}
    >
      <section
        aria-labelledby="gate-title"
        className="mx-auto flex w-full max-w-[600px] flex-col items-center text-center"
      >
        <span className="bg-g-50 grid size-16 place-items-center rounded-2xl">
          <Icon name="i-lock-key" className="fill-g-700 size-8" />
        </span>
        <Eyebrow className="mt-6">Health assessment</Eyebrow>
        <Heading as="h1" id="gate-title" look="h2" className="mt-2">
          {isNotReady ? 'Pick up where you left off' : 'Finish your request first'}
        </Heading>
        <p className="text-16 text-ink-2 mt-4 max-w-[52ch]">
          {isNotReady
            ? 'Whenever you’re ready, come back and pick up where you left off. We’ll be here.'
            : 'The health assessment opens once you’ve requested coaching. It takes about 3 minutes.'}
        </p>
        <ButtonLink
          href="/request-coaching"
          size="xl"
          className="mt-10 w-full sm:w-auto sm:min-w-[280px]"
        >
          {isNotReady ? 'Change my answers' : 'Request Coaching'}{' '}
          <Icon name="arrow" className="ds-ico" />
        </ButtonLink>
      </section>
    </FlowShell>
  );
}
