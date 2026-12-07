'use client';

import { useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { requestCoaching } from '@/content/requestCoaching';
import { accountActions, useAccount } from '@/lib/account/store';

export type IntakeResultProps = { onRestart: () => void };

/** Not eligible right now: details saved, the free first chapter of Responsive Living, and the newsletter */
export function IntakeResult({ onRestart }: IntakeResultProps) {
  const c = requestCoaching.notReady;
  const n = c.newsletter;
  const { intake } = useAccount();
  const details = intake.details;
  const [email, setEmail] = useState(details?.email ?? '');
  const [isSubscribed, setIsSubscribed] = useState(!!details?.hasMarketing);
  return (
    <section
      aria-labelledby="rc-result-title"
      className="my-auto flex w-full animate-[rise_.5s_var(--ease)_both] flex-col items-center py-10 text-center lg:py-12"
    >
      <span
        aria-hidden="true"
        className="bg-g-50 text-g-700 grid size-14 place-items-center rounded-full text-[24px]"
      >
        <Icon name="check" className="ds-ico" />
      </span>
      <Heading as="h1" look="page" id="rc-result-title" className="mt-6 max-w-[22ch]">
        {c.title}
      </Heading>
      {c.body.map((p) => (
        <p key={p} className="ds-t-14 ds-c-2 mt-3 max-w-[48ch]">
          {p}
        </p>
      ))}
      <ButtonLink
        href={c.href}
        target="_blank"
        rel="noopener noreferrer"
        size="xl"
        isBlock
        className="mt-8 sm:w-auto sm:min-w-[280px]"
      >
        {c.cta} <Icon name="arrow" className="ds-ico" />
      </ButtonLink>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!email.includes('@')) return;
          if (details)
            accountActions.saveIntake({ details: { ...details, email, hasMarketing: true } });
          setIsSubscribed(true);
        }}
        className="ds-card mt-8 w-full p-5 text-left"
      >
        <p className="ds-t-14 ds-w-500 text-ink">{n.title}</p>
        <p className="ds-t-12 ds-c-2 mt-0.5">{n.body}</p>
        {isSubscribed ? (
          <p role="status" className="ds-t-14 text-g-700 mt-4 flex items-center gap-1.5">
            <Icon name="check" className="ds-ico" />
            {n.done}
          </p>
        ) : (
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <label htmlFor="nl-email" className="sr-only">
              {n.label}
            </label>
            <input
              id="nl-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="ds-input flex-1"
            />
            <Button type="submit" variant="secondary" size="md">
              {n.submit}
            </Button>
          </div>
        )}
      </form>

      <Button variant="ghost" size="md" className="mt-4" onClick={onRestart}>
        {c.restart}
      </Button>
    </section>
  );
}
