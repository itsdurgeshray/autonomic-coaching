'use client';

import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import type { AssessmentSummary } from '@/lib/assessment/summary';
import type { IntakeState } from '@/lib/account/types';

export type NextStepCardProps = { intake: IntakeState; assessment: AssessmentSummary | null };

type Step = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  progress?: number;
  art?: string;
};

function pick(intake: IntakeState, a: AssessmentSummary | null): Step {
  if (intake.status === 'not-ready') {
    return {
      eyebrow: 'Request Coaching',
      title: 'Thank you. We’ve saved your details.',
      body: 'Whenever you’re ready, come back and pick up where you left off. We’ll be here.',
      cta: 'Pick up where I left off',
      href: '/request-coaching',
    };
  }
  if (intake.status !== 'qualified') {
    const isStep3 = intake.status === 'readiness';
    return {
      eyebrow: 'Request Coaching',
      title: 'Finish your request',
      body: 'It’s a few quick questions about timing and investment, so we can suggest the right next step for you.',
      cta: 'Finish your request',
      href: isStep3 ? '/request-coaching?step=3' : '/request-coaching',
    };
  }
  if (!intake.callAt || intake.callCancelledAt) {
    return {
      eyebrow: 'Free 30-minute call',
      title: 'Let’s find a time to talk.',
      body: 'The next step is to book your free 30-minute discovery call with Justin. Discovery calls run on Tuesdays. There’s no commitment.',
      cta: 'Book your free call',
      href: '/book',
    };
  }
  if (!a || a.answered === 0) {
    return {
      eyebrow: 'While you wait for your call',
      title: 'Start your health assessment',
      body: 'The more Justin knows before your call, the more useful it will be. Complete it any time before then.',
      cta: 'Start my health assessment',
      href: '/assessment',
      art: '/assessment/stages/s0.png',
    };
  }
  if (!a.isComplete) {
    return {
      eyebrow: `Stage ${a.stage + 1} of 10 · ${a.stageName}`,
      title: 'Continue your health assessment',
      body: `${a.answered} of ${a.total} questions answered. We’ll take you straight to where you left off.`,
      cta: 'Continue',
      href: '/assessment',
      progress: a.percent,
      art: `/assessment/stages/s${a.stage}.png`,
    };
  }
  return {
    eyebrow: 'Assessment complete',
    title: 'Your butterfly has emerged',
    body: 'Your answers are reviewed before your first call. We’ll be in touch to arrange it.',
    cta: 'See my wellness report',
    href: '/report',
    art: '/assessment/stages/s9.png',
  };
}

export function NextStepCard({ intake, assessment }: NextStepCardProps) {
  const s = pick(intake, assessment);
  return (
    <section
      aria-labelledby="next-step-title"
      className="ds-card flex flex-col gap-5 p-5 md:flex-row md:items-center md:gap-6 md:px-6"
    >
      {s.art && (
        <Image
          src={s.art}
          alt=""
          width={96}
          height={96}
          className="size-14 shrink-0 object-contain"
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="ds-t-12 ds-c-3">{s.eyebrow}</p>
        <h2 id="next-step-title" className="ds-t-title mt-0.5">
          {s.title}
        </h2>
        <p className="ds-t-14 ds-c-2 mt-1 max-w-[64ch]">{s.body}</p>
        {s.progress !== undefined && (
          <div className="mt-3 flex max-w-[360px] items-center gap-3">
            <span
              className="ds-bar ds-sm flex-1"
              role="progressbar"
              aria-valuenow={s.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={s.title}
            >
              <i style={{ width: `${s.progress}%` }} />
            </span>
            <span className="ds-t-12 ds-c-3 ds-num">{s.progress}%</span>
          </div>
        )}
      </div>
      <ButtonLink href={s.href} size="lg" isBlock className="md:w-auto md:shrink-0">
        {s.cta}
      </ButtonLink>
    </section>
  );
}
