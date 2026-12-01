'use client';

import { Button, ButtonLink } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { requestCoaching } from '@/content/requestCoaching';

export type IntakeResultProps = { onRestart: () => void };

/** End of Request Coaching when now isn't the right time: details saved, and the book as a gentle next step */
export function IntakeResult({ onRestart }: IntakeResultProps) {
  const c = requestCoaching.notReady;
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
      <Button variant="ghost" size="md" className="mt-3" onClick={onRestart}>
        {c.restart}
      </Button>
    </section>
  );
}
