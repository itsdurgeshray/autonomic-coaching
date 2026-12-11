'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PortalShell } from '@/components/account/PortalShell';
import { StartAssessment } from '@/components/account/StartAssessment';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { dayTime } from '@/content/portal';
import { discoveryHref, hasLiveCall, MOVED_KEY } from '@/lib/account/discoveryCall';
import { cn } from '@/lib/cn';
import { bookCopy as copy } from '@/content/account';
import { accountActions, hasAssessmentConsent, useAccount } from '@/lib/account/store';

const SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
];
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* Sample availability until the booking system is connected: a few slots on some Tuesdays are taken */
const isTaken = (day: string, slot: string) =>
  (Number(day.slice(-2)) + SLOTS.indexOf(slot)) % 5 === 0;

/**
 * Book the discovery call: pick a Tuesday and a time, confirm the details, then the health
 * assessment is offered as the next step. Calls run on Tuesdays only.
 */
export function BookCall({ isChange = false }: { isChange?: boolean }) {
  const { intake, profile, session } = useAccount();
  const router = useRouter();
  const isQualified = intake.status === 'qualified';
  const [today] = useState(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  });
  /* When changing the time, open on the day of the current call */
  const startDay = isChange && hasLiveCall(intake) ? intake.callAt!.slice(0, 10) : null;
  const [month, setMonth] = useState(() =>
    startDay
      ? new Date(Number(startDay.slice(0, 4)), Number(startDay.slice(5, 7)) - 1, 1)
      : new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [day, setDay] = useState<string | null>(startDay);
  const [slot, setSlot] = useState<string | null>(null);

  useEffect(() => {
    if (!isQualified) router.replace('/request-coaching');
  }, [isQualified, router]);
  if (!isQualified) return null;

  /* Changing the time needs a booked call; without one this is a normal booking */
  const isLive = hasLiveCall(intake);
  const isMoving = isChange && isLive;
  const booked = isLive && !isMoving ? new Date(intake.callAt!) : null;
  const d = intake.details;
  const name = profile?.fullName || `${d?.firstName ?? ''} ${d?.lastName ?? ''}`.trim();

  if (booked) {
    return (
      <PortalShell
        title={copy.confirmed.title}
        intro={copy.confirmed.intro}
        back={{ label: copy.back, href: '/account' }}
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <section className="ds-card p-5 md:p-6">
            <div className="flex items-center gap-3">
              <span className="bg-g-50 text-g-700 grid size-11 place-items-center rounded-full">
                <Icon name="check" className="ds-ico text-[20px]" />
              </span>
              <div>
                <p className="ds-t-12 ds-c-2">{copy.eyebrow}</p>
                <p className="ds-t-title">
                  {booked.toLocaleDateString('en-GB', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                  })}
                </p>
                <p className="ds-t-14 ds-c-2 ds-num">
                  {booked.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} · 30
                  minutes · video call
                </p>
              </div>
            </div>
            <p className="ds-t-12 ds-c-2 bg-page mt-5 rounded-[10px] px-3 py-2">
              {copy.confirmed.email}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ButtonLink href={discoveryHref} variant="secondary" size="md">
                {copy.confirmed.manage}
              </ButtonLink>
              <ButtonLink href="/book?change=1" variant="ghost" size="md">
                {copy.confirmed.change}
              </ButtonLink>
            </div>
          </section>
          <section className="ds-card ds-raised border-g-100 p-5 md:p-6">
            <p className="ds-t-12 text-g-700">{copy.nudge.eyebrow}</p>
            <h2 className="ds-t-title mt-1">{copy.nudge.title}</h2>
            <p className="ds-t-14 ds-c-2 mt-1">{copy.nudge.body}</p>
            <StartAssessment
              label={hasAssessmentConsent(profile) ? copy.nudge.cta : copy.nudge.ctaFirst}
              className="mt-5 flex flex-col items-start gap-2"
            />
          </section>
        </div>
      </PortalShell>
    );
  }

  /* Calendar for the month: only future Tuesdays can be chosen */
  const first = month.getDay();
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array(first).fill(null),
    ...Array.from(
      { length: count },
      (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1),
    ),
  ];
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);

  function confirm() {
    if (!day || !slot) return;
    const at = `${day}T${slot}`;
    if (isMoving) {
      accountActions.saveIntake({
        callAt: at,
        previousCallAt: intake.previousCallAt ?? intake.callAt,
        rescheduledAt: new Date().toISOString(),
      });
      try {
        sessionStorage.setItem(MOVED_KEY, '1');
      } catch {}
      router.push(discoveryHref);
      return;
    }
    accountActions.saveIntake({
      bookedAt: new Date().toISOString(),
      callAt: at,
      previousCallAt: undefined,
      rescheduledAt: undefined,
      callCancelledAt: undefined,
    });
    window.scrollTo(0, 0);
  }

  const step = (n: number, title: string, sub: string) => (
    <div className="border-line-2 flex items-start gap-3 border-b px-5 py-4 md:px-6">
      <span className="ds-t-12 ds-num bg-g-50 text-g-700 grid size-7 shrink-0 place-items-center rounded-full">
        {n}
      </span>
      <div>
        <h2 className="ds-t-16 ds-w-500 text-ink">{title}</h2>
        <p className="ds-t-12 ds-c-2">{sub}</p>
      </div>
    </div>
  );

  const picker = (
    <div className="grid gap-6 p-5 md:grid-cols-[300px_minmax(0,1fr)] md:p-6">
      <div className="bg-page rounded-[16px] p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="ds-btn ds-btn-ghost ds-btn-icon ds-btn-sm"
            disabled={!canPrev}
            aria-label="Previous month"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
          >
            <Icon name="i-caret-left" className="ds-ico" />
          </button>
          <p className="ds-t-14 ds-w-500 text-ink">
            {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
          </p>
          <button
            type="button"
            className="ds-btn ds-btn-ghost ds-btn-icon ds-btn-sm"
            aria-label="Next month"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          >
            <Icon name="i-caret-right" className="ds-ico" />
          </button>
        </div>
        <div
          className="mt-3 grid grid-cols-7 gap-1 text-center"
          role="grid"
          aria-label="Choose a Tuesday"
        >
          {WEEK.map((w) => (
            <span key={w} className={cn('ds-t-12', w === 'Tue' ? 'text-g-700 ds-w-500' : 'ds-c-3')}>
              {w}
            </span>
          ))}
          {cells.map((c, i) => {
            if (!c) return <span key={`e${i}`} />;
            const key = iso(c);
            const isOpen = c.getDay() === 2 && c > today;
            const isSel = key === day;
            return (
              <button
                key={key}
                type="button"
                disabled={!isOpen}
                aria-pressed={isSel}
                aria-label={c.toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
                onClick={() => {
                  setDay(key);
                  setSlot(null);
                }}
                className={cn(
                  'ds-t-14 ds-num grid aspect-square place-items-center rounded-full transition-colors',
                  isSel
                    ? 'bg-g-700 text-white'
                    : isOpen
                      ? 'text-ink bg-g-50 hover:bg-g-100 ds-w-500'
                      : 'ds-c-3 cursor-default opacity-50',
                )}
              >
                {c.getDate()}
              </button>
            );
          })}
        </div>
        <p className="ds-t-12 ds-c-2 mt-3">{copy.tuesdays}</p>
      </div>
      <div>
        <p className="ds-t-14 ds-w-500 text-ink">
          {day
            ? new Date(`${day}T00:00`).toLocaleDateString('en-GB', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })
            : copy.pick.choose}
        </p>
        {day ? (
          <div
            className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4"
            role="radiogroup"
            aria-label="Available times"
          >
            {SLOTS.map((s) => {
              const isCurrent = isMoving && `${day}T${s}` === intake.callAt;
              const taken = isTaken(day, s) || isCurrent;
              const isSel = s === slot;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={isSel}
                  disabled={taken}
                  onClick={() => setSlot(s)}
                  className={cn(
                    'ds-t-14 ds-num h-11 rounded-[10px] border transition-colors',
                    isSel
                      ? 'border-g-700 bg-g-700 text-white'
                      : isCurrent
                        ? 'border-g-300 text-g-700 bg-g-50 cursor-default'
                        : taken
                          ? 'border-line-2 ds-c-3 bg-page cursor-not-allowed line-through'
                          : 'border-line text-ink bg-card hover:border-g-600',
                  )}
                >
                  {s}
                  {isCurrent && <span className="ds-t-12"> · {copy.change.yours}</span>}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="ds-t-14 ds-c-2 border-line mt-3 grid h-[148px] place-items-center rounded-[12px] border border-dashed">
            {copy.pick.empty}
          </p>
        )}
      </div>
    </div>
  );

  if (isMoving) {
    const next = day && slot ? dayTime(`${day}T${slot}`) : null;
    return (
      <PortalShell
        title={copy.change.title}
        intro={copy.change.intro}
        back={{ label: copy.change.back, href: discoveryHref }}
      >
        <section className="ds-card overflow-hidden">
          <div className="border-line-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b px-5 py-4 md:px-6">
            <div className="min-w-0">
              <p className="ds-t-12 ds-c-3">{copy.change.current}</p>
              <p
                className={cn('ds-t-16 ds-num', next ? 'ds-c-3 line-through' : 'ds-w-500 text-ink')}
              >
                {dayTime(intake.callAt!)}
              </p>
            </div>
            <Icon name="i-arrow-right" className="ds-ico ds-c-3 text-[20px]" />
            <div className="min-w-0">
              <p className="ds-t-12 ds-c-3">{copy.change.next}</p>
              <p className={cn('ds-t-16 ds-num', next ? 'ds-w-500 text-g-700' : 'ds-c-3')}>
                {next ?? copy.change.none}
              </p>
            </div>
          </div>
          {picker}
          <div className="bg-page border-line-2 flex flex-col-reverse gap-2 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-end md:px-6">
            <Link href={discoveryHref} className="ds-btn ds-btn-ghost ds-btn-lg">
              {copy.change.keep}
            </Link>
            <Button size="lg" disabled={!next} onClick={confirm} className="sm:min-w-[220px]">
              {copy.change.confirm}
            </Button>
          </div>
        </section>
      </PortalShell>
    );
  }

  return (
    <PortalShell
      title={copy.title}
      intro={copy.intro}
      back={{ label: copy.back, href: '/account' }}
    >
      <section className="ds-card overflow-hidden">
        {step(1, copy.pick.title, copy.pick.sub)}
        {picker}
      </section>

      <section className="ds-card overflow-hidden">
        {step(2, copy.details.title, copy.details.sub)}
        <dl className="grid gap-4 p-5 sm:grid-cols-3 md:p-6">
          {[
            ['Full name', name],
            ['Email', session?.email ?? d?.email ?? ''],
            ['Phone', d?.phone || profile?.phone || 'Not added'],
          ].map(([a, b]) => (
            <div key={a} className="ds-field ds-compact">
              <dt className="ds-t-12 ds-c-2">{a}</dt>
              <dd className="ds-input bg-page flex items-center">{b}</dd>
            </div>
          ))}
        </dl>
        <div className="bg-page border-line-2 flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="ds-t-12 ds-c-2 flex items-center gap-1.5">
            <Icon name="i-info" className="ds-ico text-[14px]" />
            {copy.details.note}
          </p>
          <Button size="lg" disabled={!day || !slot} onClick={confirm} className="sm:min-w-[200px]">
            {day && slot ? `${copy.details.confirm} · ${slot}` : copy.details.confirm}
          </Button>
        </div>
      </section>
    </PortalShell>
  );
}
