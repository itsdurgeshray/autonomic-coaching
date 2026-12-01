'use client';

import { ButtonLink, buttonClass } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { emergencyFor } from '@/content/countries';
import { medicalHistory, type PauseId } from '@/content/medicalHistory';
import { useAccount } from '@/lib/account/store';

export type SafetyPauseProps = { reason: PauseId; onChange: () => void };

/**
 * Shown when a safety answer stops the assessment. One calm screen that fits the viewport: why it stopped,
 * who to contact, one button that dials the emergency number for the person's country.
 */
export function SafetyPause({ reason, onChange }: SafetyPauseProps) {
  const { intake } = useAccount();
  const c = medicalHistory.paused;
  const r = c.reasons[reason];
  const { number, country } = emergencyFor(intake.details?.country);

  return (
    <section
      aria-labelledby="pause-title"
      className="flex w-full animate-[rise_.5s_var(--ease)_both] flex-col items-center py-8 text-center md:py-10"
    >
      <span
        aria-hidden="true"
        className={cn(
          'grid size-12 place-items-center rounded-full text-[22px]',
          r.isUrgent ? 'bg-danger-bg text-danger' : 'bg-b-25 text-b-700',
        )}
      >
        <Icon name={r.isUrgent ? 'i-first-aid' : 'i-shield-plus'} className="ds-ico" />
      </span>
      <p className="ds-t-12 ds-c-3 mt-4">{c.eyebrow}</p>
      <Heading as="h1" look="page" id="pause-title" className="mt-1">
        {c.title}
      </Heading>
      <p className="ds-t-14 ds-c-2 mt-3 max-w-[44ch]">
        <strong className="ds-w-500 text-ink">{r.label}.</strong> {r.line} {c.advice}
      </p>

      <a
        href={`tel:${number}`}
        className={cn(
          buttonClass({ variant: r.isUrgent ? 'danger' : 'secondary', size: 'xl' }),
          'mt-6 min-w-[240px]',
        )}
      >
        <Icon name="i-phone" className="ds-ico" />
        <span className="ds-num">{c.call(number)}</span>
      </a>
      <p className="ds-t-12 ds-c-2 mt-2">{c.callLine(country)}</p>
      {reason === 'crisis' && <p className="ds-t-12 text-ink mt-1">{c.crisisLine}</p>}

      <p className="ds-t-12 ds-c-2 mt-6 flex items-center gap-1.5">
        <Icon name="check" className="ds-ico text-g-700 text-[14px]" />
        {c.notified}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <button type="button" className="ds-link ds-ink ds-t-14" onClick={onChange}>
          {c.change}
        </button>
        <ButtonLink href="/account" variant="ghost" size="sm">
          {c.account}
        </ButtonLink>
      </div>
    </section>
  );
}
