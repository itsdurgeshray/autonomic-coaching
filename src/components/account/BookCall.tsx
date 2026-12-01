'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FlowShell } from '@/components/account/FlowShell';
import { Heading } from '@/components/ui/Heading';
import { Icon, type IconProps } from '@/components/ui/Icon';
import { bookCopy as copy, journeySteps } from '@/content/account';
import { useAccount } from '@/lib/account/store';

export type BookCallProps = { brand: string };

const FACT_ICONS: IconProps['name'][] = ['i-user', 'i-clock', 'i-video-camera'];

/** The next four Tuesdays, for the calendar preview until the booking widget is connected */
function nextTuesdays(count: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + ((2 - d.getDay() + 7) % 7 || 7));
  return Array.from({ length: count }, (_, i) => {
    const t = new Date(d);
    t.setDate(d.getDate() + i * 7);
    return t;
  });
}

/** Client area after login: book the Tuesday discovery call. One decision per screen, the rest stays quiet. */
export function BookCall({ brand }: BookCallProps) {
  const { intake } = useAccount();
  const router = useRouter();
  const isQualified = intake.status === 'qualified';
  /* Rendered behind RequireSession, so the dates are worked out in the browser's own time zone */
  const [days] = useState(() => nextTuesdays(4));

  /* The calendar is gated behind qualification as well as login */
  useEffect(() => {
    if (!isQualified) router.replace('/request-coaching');
  }, [isQualified, router]);
  if (!isQualified) return null;

  return (
    <FlowShell
      brand={brand}
      steps={journeySteps}
      currentId="call"
      exit={{ label: copy.back, href: '/account' }}
    >
      <div className="mx-auto grid w-full max-w-[1040px] items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-12 lg:gap-y-0">
        <section
          aria-labelledby="book-title"
          className="flex flex-col lg:col-start-1 lg:row-start-1 lg:pt-4"
        >
          <p className="ds-t-12 ds-c-3">{copy.eyebrow}</p>
          <Heading as="h1" look="page" id="book-title" className="mt-1">
            {copy.title}
          </Heading>
          <p className="ds-t-14 ds-c-2 mt-2 max-w-[44ch]">{copy.intro}</p>
        </section>

        <div className="flex flex-col gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <section aria-labelledby="book-cal-title" className="ds-card ds-raised p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <h2 id="book-cal-title" className="ds-t-title">
                {copy.calendarTitle}
              </h2>
              <span className="ds-badge ds-pill">{copy.noObligation}</span>
            </div>
            <p className="ds-t-12 ds-c-2 mt-1">{copy.tuesdays}</p>

            {/* Preview of the coming Tuesdays; the embedded booking widget replaces this block */}
            <ul role="list" className="mt-5 grid grid-cols-4 gap-2" aria-describedby="book-pending">
              {days.map((d) => (
                <li
                  key={d.toISOString()}
                  className="border-line-2 bg-page flex flex-col items-center rounded-[12px] border py-3"
                >
                  <span className="ds-t-12 ds-c-3">
                    {d.toLocaleDateString(undefined, { weekday: 'short' })}
                  </span>
                  <span className="ds-t-title ds-num text-ink">{d.getDate()}</span>
                  <span className="ds-t-12 ds-c-3">
                    {d.toLocaleDateString(undefined, { month: 'short' })}
                  </span>
                </li>
              ))}
            </ul>
            <p
              id="book-pending"
              className="ds-t-12 ds-c-2 border-line-2 mt-4 flex items-center justify-center gap-1.5 rounded-[10px] border border-dashed px-3 py-3 text-center"
            >
              <Icon name="i-calendar-blank" className="ds-ico text-[16px]" />
              {copy.calendarPending}
            </p>
          </section>

          <Link
            href="/assessment"
            className="ds-card group hover:bg-g-50 flex items-center gap-4 p-4 transition-colors md:px-5"
          >
            <span className="bg-g-50 text-g-700 grid size-10 shrink-0 place-items-center rounded-[10px] group-hover:bg-white">
              <Icon name="i-list-checks" className="ds-ico text-[20px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="ds-t-14 ds-w-500 text-ink block">{copy.assessmentTitle}</span>
              <span className="ds-t-12 ds-c-2 block">{copy.assessmentBody}</span>
            </span>
            <Icon name="arrow" className="ds-ico text-g-700 shrink-0" />
            <span className="sr-only">{copy.assessmentCta}</span>
          </Link>
        </div>

        <section
          aria-label={copy.discussTitle}
          className="flex flex-col lg:col-start-1 lg:row-start-2"
        >
          <ul role="list" aria-label={copy.callTitle} className="flex flex-wrap gap-2 lg:mt-5">
            {copy.facts.map((f, i) => (
              <li
                key={f}
                className="ds-t-12 text-ink border-line-2 bg-card flex items-center gap-1.5 rounded-full border px-3 py-1.5"
              >
                <Icon name={FACT_ICONS[i] ?? 'check'} className="ds-ico text-g-700 text-[14px]" />
                {f}
              </li>
            ))}
          </ul>

          <h2 className="ds-t-14 ds-w-500 text-ink mt-8">{copy.discussTitle}</h2>
          <ol className="mt-3 flex flex-col gap-2.5">
            {copy.discuss.map((d, i) => (
              <li key={d} className="ds-t-14 ds-c-2 flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="ds-t-12 ds-num bg-g-50 text-g-700 grid size-6 shrink-0 place-items-center rounded-full"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{d}</span>
              </li>
            ))}
          </ol>
          <p className="ds-t-12 ds-c-3 mt-6 flex items-center gap-1.5">
            <Icon name="i-lock-simple" className="ds-ico text-g-700 text-[14px]" />
            {copy.confidential}
          </p>
        </section>
      </div>
    </FlowShell>
  );
}
