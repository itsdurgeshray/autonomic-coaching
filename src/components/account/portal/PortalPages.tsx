'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { PortalShell } from '@/components/account/PortalShell';
import {
  Facts,
  FilterBar,
  ItemTable,
  Panel,
  RecordCard,
  StatusBadge,
  Timeline,
  UpcomingBanner,
} from '@/components/account/portal/RecordParts';
import { Button, ButtonLink, buttonClass } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { bookCopy } from '@/content/account';
import { accountActions } from '@/lib/account/store';
import { DISCOVERY_ID, MOVED_KEY, useMyConsultations } from '@/lib/account/discoveryCall';
import {
  day,
  dayTime,
  helpArticles,
  money,
  orders,
  portalCopy as C,
  prescriptions,
  transactions,
  type Status,
} from '@/content/portal';

const L = C.labels;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const orderTotal = (o: (typeof orders)[number]) =>
  o.items.reduce((a, i) => a + i.price * i.qty, 0) + o.shipping;
const RESCHEDULE = '/book?change=1';
/** The next call, from the consultations with the person's own booking merged in */
const useUpcoming = () => useMyConsultations().find((c) => c.status === 'Upcoming');

/** Search, status and date order for a list of records */
function useFilter<T>(
  list: T[],
  text: (r: T) => string,
  status: (r: T) => Status,
  date: (r: T) => string,
) {
  const [q, setQ] = useState('');
  const [st, setSt] = useState('');
  const [sort, setSort] = useState<'new' | 'old'>('new');
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return list
      .filter((r) => (!t || text(r).toLowerCase().includes(t)) && (!st || status(r) === st))
      .sort((a, b) => (sort === 'new' ? 1 : -1) * date(b).localeCompare(date(a)));
  }, [list, q, st, sort, text, status, date]);
  const statuses = [...new Set(list.map(status))];
  return {
    rows,
    bar: { q, onQ: setQ, status: st, onStatus: setSt, sort, onSort: setSort, statuses },
  };
}

const Empty = () => (
  <p className="ds-card ds-t-14 ds-c-2 p-6 text-center">No records match these filters.</p>
);
const btn = (variant: 'primary' | 'secondary' = 'secondary') =>
  buttonClass({ variant, size: 'md', isBlock: true });

/* Consultations */
export function ConsultationsList() {
  const list = useMyConsultations();
  const upcoming = list.find((c) => c.status === 'Upcoming');
  const f = useFilter(
    list,
    (c) => `${c.title} ${c.with} ${c.bookingId}`,
    (c) => c.status,
    (c) => c.date,
  );
  return (
    <PortalShell
      title={C.consultations.title}
      intro={C.consultations.intro}
      back={C.back}
      area="consultations"
    >
      {upcoming && (
        <UpcomingBanner
          title={`${upcoming.title} with ${upcoming.with}`}
          at={upcoming.date}
          href={`/account/consultations/${upcoming.id}`}
        />
      )}
      <FilterBar {...f.bar} placeholder="Search by consultation, practitioner or booking ID" />
      {f.rows.length ? (
        f.rows.map((c) => (
          <RecordCard
            key={c.id}
            head={c.bookingId}
            badge={<StatusBadge status={c.status} />}
            meta={`${c.duration} · ${c.mode}`}
            icon="i-calendar-check"
            title={c.title}
            lines={[`${dayTime(c.date)} · ${c.with}`]}
            actions={
              <>
                <Link
                  href={`/account/consultations/${c.id}`}
                  className={btn(c.status === 'Upcoming' ? 'primary' : 'secondary')}
                >
                  {c.status === 'Upcoming' ? 'Manage booking' : 'View details'}
                </Link>
                {c.status === 'Upcoming' && (
                  <Link href={RESCHEDULE} className={btn()}>
                    {C.consultations.reschedule}
                  </Link>
                )}
              </>
            }
          />
        ))
      ) : (
        <Empty />
      )}
    </PortalShell>
  );
}

export function ConsultationDetail({ id }: { id: string }) {
  const c = useMyConsultations().find((x) => x.id === id)!;
  const k = C.consultations;
  const [isCancelling, setIsCancelling] = useState(false);
  /* Shown once, right after the call time was changed */
  const [moved] = useState(() => {
    try {
      return sessionStorage.getItem(MOVED_KEY);
    } catch {
      return null;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.removeItem(MOVED_KEY);
    } catch {}
  }, []);
  const isUpcoming = c.status === 'Upcoming';
  const rescheduled = c.timeline.some((t) => /Rescheduled/.test(t.label));
  return (
    <PortalShell
      title={c.title}
      eyebrow={`${c.bookingId} · ${c.with}`}
      back={{ label: k.title, href: '/account/consultations' }}
      aside={<StatusBadge status={c.status} />}
    >
      {moved && isUpcoming && (
        <div
          role="status"
          className="ds-card border-g-100 bg-g-50 flex items-start gap-3 p-4 md:px-6"
        >
          <span className="bg-g-600 grid size-7 shrink-0 place-items-center rounded-full text-white">
            <Icon name="check" className="ds-ico text-[14px]" />
          </span>
          <div>
            <p className="ds-t-14 ds-w-500 text-ink">
              {bookCopy.moved.title} {dayTime(c.date)}
            </p>
            <p className="ds-t-12 ds-c-2">{bookCopy.moved.note}</p>
          </div>
        </div>
      )}
      <section className="ds-card p-5 md:p-6">
        <Facts
          items={[
            { label: 'Scheduled', value: dayTime(c.date) },
            { label: 'Length', value: `${c.duration} · ${c.mode}` },
            { label: 'Recommendation', value: c.recommendation ?? 'None yet' },
            { label: 'Last rescheduled by', value: rescheduled ? 'You' : 'Not rescheduled' },
          ]}
        />
      </section>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          {c.hasRecording && (
            <Panel title="Consultation recording">
              <div className="bg-g-900 relative grid aspect-video max-h-[280px] w-full place-items-center overflow-hidden rounded-[12px] text-white">
                <span className="grid size-14 place-items-center rounded-full bg-white/15 backdrop-blur">
                  <Icon name="i-video-camera" className="ds-ico text-[24px]" />
                </span>
                <span className="ds-t-12 absolute bottom-3 left-4 text-white/70">
                  Available to you and your coach only
                </span>
              </div>
            </Panel>
          )}
          {c.summary ? (
            <Panel title={k.summary}>
              <p className="ds-t-14 ds-c-2">{c.summary}</p>
              {c.nextSteps && (
                <>
                  <h3 className="ds-t-16 ds-w-500 text-ink mt-5">{k.nextSteps}</h3>
                  <ol className="mt-2 flex flex-col gap-2">
                    {c.nextSteps.map((n, i) => (
                      <li key={n} className="ds-t-14 text-ink flex gap-2">
                        <span className="ds-t-12 ds-num bg-g-50 text-g-700 grid size-6 shrink-0 place-items-center rounded-full">
                          {i + 1}
                        </span>
                        {n}
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </Panel>
          ) : (
            <Panel title={k.agenda}>
              <ul role="list" className="flex flex-col gap-2">
                {c.agenda.map((a) => (
                  <li key={a} className="ds-t-14 text-ink flex gap-2">
                    <Icon name="check" className="ds-ico text-g-700 mt-0.5 shrink-0 text-[16px]" />
                    {a}
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
        <div className="flex flex-col gap-6">
          <section className="ds-card ds-raised p-5 md:p-6">
            <h2 className="ds-t-16 ds-w-500 text-ink">Manage your booking</h2>
            {isUpcoming && isCancelling ? (
              <div className="bg-page mt-4 flex flex-col gap-2 rounded-[12px] p-4">
                <p className="ds-t-14 ds-w-500 text-ink">{bookCopy.cancel.ask}</p>
                <p className="ds-t-12 ds-c-2">
                  {dayTime(c.date)}. {bookCopy.cancel.note}
                </p>
                <Button
                  variant="danger"
                  size="lg"
                  isBlock
                  className="mt-2"
                  onClick={() => {
                    accountActions.saveIntake({ callCancelledAt: new Date().toISOString() });
                    setIsCancelling(false);
                  }}
                >
                  {bookCopy.cancel.yes}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  isBlock
                  onClick={() => setIsCancelling(false)}
                >
                  {bookCopy.cancel.keep}
                </Button>
              </div>
            ) : isUpcoming ? (
              <div className="mt-4 flex flex-col gap-2">
                <Button size="lg" isBlock disabled>
                  <Icon name="i-video-camera" className="ds-ico" />
                  {k.join}
                </Button>
                <p className="ds-t-12 ds-c-2 text-center">{k.joinSoon}</p>
                <ButtonLink
                  href={RESCHEDULE}
                  variant="secondary"
                  size="lg"
                  isBlock
                  className="mt-2"
                >
                  {k.reschedule}
                </ButtonLink>
                <Button
                  variant="dangerSoft"
                  size="lg"
                  isBlock
                  onClick={() => setIsCancelling(true)}
                >
                  Cancel booking
                </Button>
                <p className="ds-t-12 ds-c-3 mt-1">
                  Changes are free up to 24 hours before your call.
                </p>
              </div>
            ) : c.status === 'Cancelled' && c.id === DISCOVERY_ID ? (
              <div className="mt-2 flex flex-col gap-3">
                <p className="ds-t-14 ds-c-2">{bookCopy.cancel.note}</p>
                <ButtonLink href="/book" size="lg" isBlock>
                  {bookCopy.cancel.rebook}
                </ButtonLink>
              </div>
            ) : (
              <p className="ds-t-14 ds-c-2 mt-2">
                This consultation is {c.status.toLowerCase()} and can no longer be changed.
              </p>
            )}
            {c.recommendation && (
              <Link href="/account/prescriptions/rx-210" className={cn(btn(), 'mt-4')}>
                View recommendation
              </Link>
            )}
          </section>
          <Panel title="Booking timeline">
            <Timeline items={c.timeline} />
          </Panel>
        </div>
      </div>
    </PortalShell>
  );
}

/* Prescriptions */
export function PrescriptionsList() {
  const f = useFilter(
    prescriptions,
    (p) => `${p.id} ${p.title} ${p.by} ${p.items.map((i) => i.name).join(' ')}`,
    (p) => p.status,
    (p) => p.issued,
  );
  return (
    <PortalShell
      title={C.prescriptions.title}
      intro={C.prescriptions.intro}
      back={C.back}
      area="prescription"
    >
      <FilterBar {...f.bar} placeholder="Search by number, item or practitioner" />
      {f.rows.length ? (
        f.rows.map((p) => (
          <RecordCard
            key={p.id}
            head={`Prescription ${p.id.toUpperCase()}`}
            badge={<StatusBadge status={p.status} />}
            meta={`Prescribed on ${day(p.issued)}`}
            icon="i-pill"
            title={p.title}
            lines={[
              `${plural(p.items.length, 'item')} · ${p.items.map((i) => i.name).join(', ')}`,
              p.by,
            ]}
            actions={
              <>
                {p.order && p.status === 'Active' && (
                  <Link href={`/account/prescriptions/${p.id}/order`} className={btn('primary')}>
                    Order treatment
                  </Link>
                )}
                <Link href={`/account/prescriptions/${p.id}`} className={btn()}>
                  View prescription
                </Link>
                <Link href="/help" className={btn()}>
                  Contact support
                </Link>
              </>
            }
          />
        ))
      ) : (
        <Empty />
      )}
    </PortalShell>
  );
}

export function PrescriptionDetail({ id }: { id: string }) {
  const p = prescriptions.find((x) => x.id === id)!;
  const k = C.prescriptions;
  return (
    <PortalShell
      title={p.title}
      eyebrow={`Prescription ${p.id.toUpperCase()}`}
      back={{ label: k.title, href: '/account/prescriptions' }}
      aside={
        p.order && p.status === 'Active' ? (
          <ButtonLink href={`/account/prescriptions/${p.id}/order`} size="lg">
            Order treatment <Icon name="arrow" className="ds-ico" />
          </ButtonLink>
        ) : (
          <StatusBadge status={p.status} />
        )
      }
    >
      <section className="ds-card p-5 md:p-6">
        <Facts
          items={[
            { label: 'Issued', value: day(p.issued) },
            { label: 'Prescribed by', value: p.by },
            { label: 'Items', value: p.items.length },
            { label: L.status, value: <StatusBadge status={p.status} /> },
          ]}
        />
      </section>
      <ItemTable cols={k.itemCols} rows={p.items.map((i) => [i.name, i.dose, i.when, i.length])} />
      <Panel title={k.notes}>
        <p className="ds-t-14 ds-c-2">{p.notes}</p>
      </Panel>
    </PortalShell>
  );
}

/** Order this month's treatment: choose how many days to order now; the rest moves to the next order */
export function OrderTreatment({ id }: { id: string }) {
  const p = prescriptions.find((x) => x.id === id)!;
  const o = p.order!;
  const [days, setDays] = useState(30);
  const [isPlaced, setIsPlaced] = useState(false);
  const [showMaths, setShowMaths] = useState(false);
  const totalDoses = o.dosesPerDay * o.days;
  const totalPacks = Math.ceil(totalDoses / o.dosesPerPack);
  const packs = Math.ceil((o.dosesPerDay * days) / o.dosesPerPack);
  const sub = packs * o.pricePerPack;
  const shipping = 6;

  if (isPlaced)
    return (
      <PortalShell title="Order placed" back={{ label: 'Orders', href: '/account/orders' }}>
        <section className="ds-card flex flex-col items-center p-8 text-center md:p-12">
          <span className="bg-g-50 text-g-700 grid size-14 place-items-center rounded-full">
            <Icon name="check" className="ds-ico text-[24px]" />
          </span>
          <h2 className="ds-t-title mt-4">Thank you. Your order is being prepared.</h2>
          <p className="ds-t-14 ds-c-2 mt-1 max-w-[46ch]">
            {packs} {packs === 1 ? 'pack' : 'packs'} for the next {days} days. We’ll email your
            tracking number when it ships.
          </p>
          <ButtonLink href="/account/orders" size="lg" className="mt-6">
            View my orders
          </ButtonLink>
        </section>
      </PortalShell>
    );

  return (
    <PortalShell
      title="Order treatment"
      eyebrow={`Prescription ${p.id.toUpperCase()} · prescribed ${day(p.issued)}`}
      back={{ label: p.title, href: `/account/prescriptions/${p.id}` }}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <section className="ds-card p-5 md:p-6">
            <p className="ds-t-12 text-g-700">
              This month’s order · month {o.month} of {o.months}
            </p>
            <h2 className="ds-t-title mt-1">How many days would you like now?</h2>
            <p className="ds-t-14 ds-c-2 mt-1">
              Up to 30 days. Anything you skip moves to your next order, so you still receive the
              full course.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                isIconOnly
                aria-label="Fewer days"
                onClick={() => setDays(Math.max(1, days - 1))}
              >
                <span aria-hidden="true">−</span>
              </Button>
              <input
                type="range"
                min={1}
                max={30}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                aria-label="Days to order now"
                className="accent-g-700 h-2 flex-1"
              />
              <Button
                variant="secondary"
                size="lg"
                isIconOnly
                aria-label="More days"
                onClick={() => setDays(Math.min(30, days + 1))}
              >
                <span aria-hidden="true">+</span>
              </Button>
              <span className="ds-t-title ds-num text-ink w-16 text-right">{days}/30</span>
            </div>
            {days < 30 && (
              <p className="ds-t-12 text-g-700 bg-g-50 mt-4 rounded-[10px] px-3 py-2">
                {30 - days} days will move to your next order. Your prescription is unchanged.
              </p>
            )}
          </section>
          <section className="ds-card p-5 md:p-6">
            <div className="flex items-start gap-4">
              <span className="bg-g-50 text-g-700 grid size-14 shrink-0 place-items-center rounded-[12px]">
                <Icon name="i-pill" className="ds-ico text-[24px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="ds-t-16 ds-w-500 text-ink">{o.product}</p>
                <p className="ds-t-14 ds-c-2">
                  {o.dosesPerDay} a day for {o.days} days · SKU {o.sku}
                </p>
              </div>
              <div className="text-right">
                <p className="ds-t-16 ds-w-500 ds-num text-ink">{money(sub)}</p>
                <p className="ds-t-12 ds-c-2 ds-num">
                  {packs} × {money(o.pricePerPack)}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="ds-link ds-ink ds-t-14 mt-4"
              aria-expanded={showMaths}
              onClick={() => setShowMaths(!showMaths)}
            >
              How we worked this out
            </button>
            {showMaths && (
              <dl className="bg-page mt-3 grid grid-cols-2 gap-x-6 gap-y-2 rounded-[12px] p-4">
                {[
                  ['Total needed', `${totalDoses} doses over ${o.days} days`],
                  ['Each pack contains', `${o.dosesPerPack} doses`],
                  ['Packs for the full course', `${totalPacks}`],
                  ['This order', `${packs} packs for ${days} days`],
                ].map(([a, b]) => (
                  <div key={a}>
                    <dt className="ds-t-12 ds-c-3">{a}</dt>
                    <dd className="ds-t-14 ds-num text-ink">{b}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        </div>
        <aside className="ds-card ds-raised flex flex-col gap-4 p-5 md:p-6 lg:sticky lg:top-6">
          <h2 className="ds-t-16 ds-w-500 text-ink">Order summary</h2>
          <dl className="ds-t-14 flex flex-col gap-2">
            {[
              ['Subtotal', money(sub)],
              ['Shipping', money(shipping)],
            ].map(([a, b]) => (
              <div key={a} className="flex justify-between">
                <dt className="ds-c-2">{a}</dt>
                <dd className="ds-num ds-w-500 text-ink">{b}</dd>
              </div>
            ))}
            <div className="border-line-2 flex justify-between border-t pt-3">
              <dt className="ds-w-500 text-ink">Total</dt>
              <dd className="ds-num ds-w-500 text-ink">{money(sub + shipping)}</dd>
            </div>
          </dl>
          <p className="ds-t-12 ds-c-2">
            Next month opens from {day(o.nextFrom)}. Quantities are set by your practitioner.
          </p>
          <Button size="xl" isBlock onClick={() => setIsPlaced(true)}>
            Place order · {money(sub + shipping)}
          </Button>
          <p className="ds-t-12 ds-c-3 flex items-center gap-1.5">
            <Icon name="i-lock-simple" className="ds-ico text-g-700 text-[14px]" />
            Paid with your saved card ending 4242
          </p>
        </aside>
      </div>
    </PortalShell>
  );
}

/* Orders */
export function OrdersList() {
  const f = useFilter(
    orders,
    (o) => `${o.id} ${o.items.map((i) => i.name).join(' ')}`,
    (o) => o.status,
    (o) => o.placed,
  );
  return (
    <PortalShell title={C.orders.title} intro={C.orders.intro} back={C.back} area="orders">
      <FilterBar {...f.bar} placeholder="Search by order number or item" />
      {f.rows.length ? (
        f.rows.map((o) => (
          <RecordCard
            key={o.id}
            head={`Order ${o.id}`}
            badge={<StatusBadge status={o.status} />}
            meta={`Placed ${day(o.placed)} · ${money(orderTotal(o))}`}
            icon="i-pill"
            title={o.items.map((i) => i.name).join(', ')}
            lines={[
              `${plural(
                o.items.reduce((a, i) => a + i.qty, 0),
                'item',
              )} · ${o.tracking ? `Tracking ${o.tracking}` : 'Tracking added when it ships'}`,
            ]}
            actions={
              <>
                <Link href={`/account/orders/${o.id}`} className={btn('primary')}>
                  View order
                </Link>
                {o.prescriptionId && (
                  <Link href={`/account/prescriptions/${o.prescriptionId}`} className={btn()}>
                    View prescription
                  </Link>
                )}
                <button type="button" onClick={() => window.print()} className={btn()}>
                  Download invoice
                </button>
              </>
            }
          />
        ))
      ) : (
        <Empty />
      )}
    </PortalShell>
  );
}

export function OrderDetail({ id }: { id: string }) {
  const o = orders.find((x) => x.id === id)!;
  const k = C.orders;
  const sub = o.items.reduce((a, i) => a + i.price * i.qty, 0);
  const [copied, setCopied] = useState(false);
  const steps = [
    o.consultationId && {
      label: 'Consultation',
      sub: day('2026-11-12'),
      href: `/account/consultations/${o.consultationId}`,
    },
    o.prescriptionId && {
      label: `Prescription ${o.prescriptionId.toUpperCase()}`,
      sub: 'Issued 14 Nov 2026',
      href: `/account/prescriptions/${o.prescriptionId}`,
    },
    { label: 'Order placed', sub: day(o.placed) },
    { label: o.status === 'Delivered' ? 'Delivered' : 'On its way to you', sub: o.status },
  ].filter(Boolean) as { label: string; sub: string; href?: string }[];
  return (
    <PortalShell
      title={`Order ${o.id}`}
      titleAddon={
        <button
          type="button"
          className="ds-btn ds-btn-ghost ds-btn-icon ds-btn-sm"
          aria-label={copied ? 'Order number copied' : 'Copy order number'}
          title={copied ? 'Copied' : 'Copy order number'}
          onClick={() => {
            void navigator.clipboard?.writeText(o.id);
            setCopied(true);
          }}
        >
          <Icon name={copied ? 'check' : 'i-clipboard-text'} className="ds-ico text-[18px]" />
        </button>
      }
      eyebrow={`Placed on ${day(o.placed)}`}
      back={{ label: k.title, href: '/account/orders' }}
      aside={<StatusBadge status={o.status} />}
    >
      <section className="ds-card flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <p className="ds-t-12 ds-c-3">Order total</p>
          <p className="ds-num ds-w-500 text-ink text-[32px] leading-[40px] tracking-[-0.02em]">
            {money(sub + o.shipping)}
          </p>
          <p className="ds-t-14 ds-c-2">
            {o.status === 'Processing'
              ? 'Your order is being prepared.'
              : o.status === 'Shipped'
                ? 'Your order is on its way.'
                : 'Your order has arrived.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {o.prescriptionId && (
            <ButtonLink
              href={`/account/prescriptions/${o.prescriptionId}`}
              variant="secondary"
              size="md"
            >
              View prescription
            </ButtonLink>
          )}
          <Button variant="secondary" size="md" onClick={() => window.print()}>
            Download invoice
          </Button>
        </div>
      </section>

      <section className="ds-card p-5 md:p-6" aria-label="Order journey">
        <h2 className="ds-t-16 ds-w-500 text-ink">Order journey</h2>
        <ol className="mt-5 grid gap-0 md:auto-cols-fr md:grid-flow-col">
          {steps.map((s, i) => {
            const isLast = i === steps.length - 1;
            const text = (
              <>
                <span className={cn('ds-t-12 block', isLast ? 'text-g-700 ds-w-500' : 'ds-c-3')}>
                  {isLast ? 'You are here' : `Step ${i + 1}`}
                </span>
                <span className="ds-t-14 ds-w-500 text-ink block">{s.label}</span>
                <span className="ds-t-12 ds-c-2 block">{s.sub}</span>
              </>
            );
            return (
              <li
                key={s.label}
                className="relative flex gap-3 pb-5 last:pb-0 md:flex-col md:gap-3 md:pb-0"
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="bg-g-300 absolute top-6 bottom-0 left-[11px] w-px md:top-[11px] md:right-0 md:bottom-auto md:left-6 md:h-px md:w-auto"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative grid size-6 shrink-0 place-items-center rounded-full',
                    isLast ? 'bg-g-50 ring-g-600 ring-2' : 'bg-g-600 text-white',
                  )}
                >
                  {isLast ? (
                    <span className="bg-g-600 size-2 rounded-full" />
                  ) : (
                    <Icon name="check" className="ds-ico text-[12px]" />
                  )}
                </span>
                <span className="min-w-0 md:pr-4">
                  {s.href ? (
                    <Link href={s.href} className="block hover:underline">
                      {text}
                    </Link>
                  ) : (
                    text
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <ItemTable
            cols={k.itemCols}
            numericFrom={1}
            rows={o.items.map((i) => [i.name, i.qty, money(i.price * i.qty)])}
            foot={[
              { label: k.subtotal, value: money(sub) },
              { label: k.shipping, value: money(o.shipping) },
              { label: k.total, value: money(sub + o.shipping), isStrong: true },
            ]}
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Panel title={k.address}>
              <p className="ds-t-14 ds-c-2">{o.address}</p>
            </Panel>
            <Panel title="Payment">
              <p className="ds-t-14 ds-c-2">{o.payment}</p>
              <p className="ds-t-12 ds-c-3 mt-1">
                {k.tracking}: {o.tracking ?? 'added when it ships'}
              </p>
            </Panel>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Panel title="What happened">
            <Timeline items={o.events} />
          </Panel>
          {o.status === 'Processing' && (
            <Button variant="dangerSoft" size="lg" isBlock>
              Cancel order
            </Button>
          )}
        </div>
      </div>
    </PortalShell>
  );
}

/* Transactions */
export function TransactionsList() {
  const upcoming = useUpcoming();
  const f = useFilter(
    transactions,
    (t) => `${t.id} ${t.description} ${t.method}`,
    (t) => t.status,
    (t) => t.date,
  );
  return (
    <PortalShell
      title={C.transactions.title}
      intro={C.transactions.intro}
      back={C.back}
      area="transactions"
    >
      {upcoming && (
        <UpcomingBanner
          title={`${upcoming.title} with ${upcoming.with}`}
          at={upcoming.date}
          href={`/account/consultations/${upcoming.id}`}
        />
      )}
      <FilterBar {...f.bar} placeholder="Search by description, reference or card" />
      {f.rows.length ? (
        <ItemTable
          cols={['Transaction', 'Type', 'Date', 'Status', 'Amount']}
          numericFrom={4}
          rows={f.rows.map((t) => [
            <Link key="l" href={`/account/transactions/${t.id}`} className="ds-link ds-ink">
              {t.description}
            </Link>,
            t.amount < 0 ? 'Refund' : /Coaching/.test(t.description) ? 'Coaching plan' : 'Order',
            day(t.date),
            <StatusBadge key="s" status={t.status} />,
            <span key="a" className={cn('ds-w-500', t.amount < 0 ? 'text-g-700' : 'text-ink')}>
              {money(t.amount)}
            </span>,
          ])}
        />
      ) : (
        <Empty />
      )}
    </PortalShell>
  );
}

const EVENT_ICON = {
  doc: 'i-clipboard-text',
  card: 'i-wallet',
  booking: 'i-calendar-check',
  refund: 'i-arrow-counter-clockwise',
} as const;
const at = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleString('en-GB', opts);

export function TransactionDetail({ id }: { id: string }) {
  const t = transactions.find((x) => x.id === id)!;
  const k = C.transactions;
  const [copied, setCopied] = useState('');
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const copy = (what: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopied(what);
  };
  const days = [...new Set(t.events.map((e) => e.at.slice(0, 10)))];
  return (
    <PortalShell title={t.description} back={{ label: k.title, href: '/account/transactions' }}>
      <section className="ds-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="ds-t-14 ds-c-2">
            Transaction {t.id} ·{' '}
            {at(t.date, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          <StatusBadge status={t.status} />
        </div>
        <p className="ds-num ds-w-500 text-ink mt-3 text-[40px] leading-[48px] tracking-[-0.02em]">
          {money(Math.abs(t.amount))}
        </p>
        <p className="ds-t-14 text-ink bg-page mt-4 rounded-[12px] px-4 py-3">{t.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" size="md" onClick={() => copy('id', t.id)}>
            <Icon name="i-clipboard-text" className="ds-ico" />
            {copied === 'id' ? 'Copied' : 'Copy transaction number'}
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => copy('sum', `${t.id}: ${t.summary}`)}
          >
            <Icon name="i-clipboard-text" className="ds-ico" />
            {copied === 'sum' ? 'Copied' : 'Copy summary'}
          </Button>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Panel title="What happened">
          {days.map((d) => (
            <div key={d} className="mt-2 first:mt-0">
              <p className="ds-t-12 ds-c-3 mb-3 uppercase">
                {at(`${d}T12:00`, { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
              <ol className="mb-4 flex flex-col">
                {t.events
                  .filter((e) => e.at.startsWith(d))
                  .map((e, i, arr) => (
                    <li key={e.label} className="relative flex gap-3 pb-5 last:pb-0">
                      {i < arr.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="bg-line absolute top-9 bottom-1 left-[15px] w-px"
                        />
                      )}
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full',
                          e.kind === 'doc'
                            ? 'bg-n-50 ds-c-2'
                            : e.kind === 'booking'
                              ? 'bg-b-25 text-b-700'
                              : 'bg-g-50 text-g-700',
                        )}
                      >
                        <Icon name={EVENT_ICON[e.kind]} className="ds-ico text-[16px]" />
                      </span>
                      <span className="min-w-0 pt-1">
                        <span className="ds-t-14 ds-w-500 text-ink block">{e.label}</span>
                        {e.sub && <span className="ds-t-12 ds-c-2 block">{e.sub}</span>}
                        <span className="ds-t-12 ds-c-3 block">
                          {at(e.at, {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        {e.kind === 'doc' && /Invoice/.test(e.label) && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="mt-2"
                            onClick={() => window.print()}
                          >
                            Download invoice
                          </Button>
                        )}
                      </span>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </Panel>

        <div className="flex flex-col gap-6">
          <section className="ds-card p-5 md:p-6">
            <h2 className="ds-t-16 ds-w-500 text-ink">Payment summary</h2>
            <div className="ds-t-14 mt-3 flex justify-between">
              <span className="ds-c-2">Transaction total</span>
              <span className="ds-num ds-w-500 text-ink">{money(Math.abs(t.amount))}</span>
            </div>
            <div className="bg-page mt-3 rounded-[12px] p-3">
              <p className="ds-t-12 ds-c-3">How you paid</p>
              <ul className="mt-2 flex flex-col gap-2.5">
                {t.breakdown.map((b) => (
                  <li key={b.label} className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="ds-t-14 text-ink block">{b.label}</span>
                      {b.sub && <span className="ds-t-12 ds-c-3 block">{b.sub}</span>}
                    </span>
                    <span
                      className={cn(
                        'ds-t-14 ds-num ds-w-500 shrink-0',
                        b.tone === 'charge'
                          ? 'text-warning'
                          : b.tone === 'credit'
                            ? 'text-g-700'
                            : 'text-ink',
                      )}
                    >
                      {b.tone === 'credit' ? '+' : ''}
                      {money(b.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-line-2 mt-4 flex items-center justify-between border-t pt-4">
              <span className="ds-t-14 ds-w-500 text-ink">
                {t.paidInTheEnd < 0 ? 'Returned to you' : 'You paid in the end'}
              </span>
              <span className="ds-t-title ds-num text-ink">{money(Math.abs(t.paidInTheEnd))}</span>
            </div>
          </section>

          <Panel title="What you got">
            <p className="ds-t-14 ds-w-500 text-ink">{t.got.title}</p>
            <p className="ds-t-12 ds-c-2">{t.got.sub}</p>
            {t.related && (
              <Link href={t.related.href} className="ds-link ds-ink ds-t-14 mt-3 inline-block">
                View {t.related.label}
              </Link>
            )}
          </Panel>

          <Panel title="Documents">
            {t.invoice && (
              <div className="border-line-2 flex items-center justify-between border-b pb-3">
                <span className="ds-t-14 text-ink flex items-center gap-2">
                  <Icon name="i-clipboard-text" className="ds-ico ds-c-3 text-[16px]" />
                  Invoice {t.invoice}
                </span>
                <button
                  type="button"
                  className="ds-link ds-ink ds-t-14"
                  onClick={() => window.print()}
                >
                  Download
                </button>
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => window.print()}>
                Download statement
              </Button>
              <ButtonLink href="mailto:" variant="secondary" size="sm">
                <Icon name="i-envelope-simple" className="ds-ico" />
                Email me the receipt
              </ButtonLink>
              <Button variant="secondary" size="sm" onClick={() => window.print()}>
                Print
              </Button>
            </div>
          </Panel>

          <Panel title="What you can do">
            <Link href="/help" className="ds-link ds-ink ds-t-14 inline-flex items-center gap-1.5">
              <Icon name="i-question" className="ds-ico text-[16px]" />
              Visit the Help Centre <Icon name="arrow" className="ds-ico" />
            </Link>
          </Panel>
        </div>
      </div>

      <section className="ds-card overflow-hidden">
        <button
          type="button"
          aria-expanded={isStatusOpen}
          aria-controls="tx-statuses"
          onClick={() => setIsStatusOpen(!isStatusOpen)}
          className="flex w-full items-center justify-between px-5 py-4 text-left md:px-6"
        >
          <span className="ds-t-16 ds-w-500 text-ink">What do these statuses mean?</span>
          <Icon
            name="i-caret-down"
            className={cn('ds-ico ds-c-2 transition-transform', isStatusOpen && 'rotate-180')}
          />
        </button>
        {isStatusOpen && (
          <dl id="tx-statuses" className="grid gap-x-10 gap-y-4 px-5 pb-6 md:grid-cols-2 md:px-6">
            {k.statuses.map(([term, def]) => (
              <div key={term}>
                <dt className="ds-t-14 ds-w-500 text-ink">{term}</dt>
                <dd className="ds-t-14 ds-c-2 mt-0.5">{def}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </PortalShell>
  );
}

/* Help center */
export function HelpCenter() {
  const [q, setQ] = useState('');
  const k = C.help;
  const term = q.trim().toLowerCase();
  const list = helpArticles.filter(
    (a) => !term || `${a.title} ${a.summary} ${a.body.join(' ')}`.toLowerCase().includes(term),
  );
  const cats = [...new Set(list.map((a) => a.category))];
  return (
    <PortalShell title={k.title} intro={k.intro} back={C.back}>
      <label className="relative block max-w-[560px]">
        <span className="sr-only">{k.search}</span>
        <Icon
          name="i-magnifying-glass"
          className="ds-ico ds-c-3 absolute top-1/2 left-4 -translate-y-1/2 text-[18px]"
        />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={k.search}
          className="ds-input ds-input-lg !pl-11"
        />
      </label>
      {cats.length ? (
        <div className="grid gap-6 md:grid-cols-2">
          {cats.map((cat) => (
            <section key={cat} className="ds-card overflow-hidden">
              <h2 className="ds-t-h3 ds-c-2 border-line-2 border-b px-5 py-3">{cat}</h2>
              <ul role="list">
                {list
                  .filter((a) => a.category === cat)
                  .map((a) => (
                    <li key={a.slug} className="border-line-2 border-b last:border-b-0">
                      <Link
                        href={`/help/${a.slug}`}
                        className="hover:bg-page group flex items-center justify-between gap-4 px-5 py-4"
                      >
                        <span>
                          <span className="ds-t-14 ds-w-500 text-ink block">{a.title}</span>
                          <span className="ds-t-12 ds-c-2 block">{a.summary}</span>
                        </span>
                        <Icon name="arrow" className="ds-ico text-g-700 shrink-0" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className="ds-t-14 ds-c-2">{k.empty}</p>
      )}
      <ContactCard />
    </PortalShell>
  );
}

export function HelpArticlePage({ slug }: { slug: string }) {
  const a = helpArticles.find((x) => x.slug === slug)!;
  const k = C.help;
  const related = helpArticles.filter((x) => x.category === a.category && x.slug !== a.slug);
  return (
    <PortalShell title={a.title} eyebrow={a.category} back={{ label: k.title, href: '/help' }}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <article className="ds-card p-5 md:p-8">
          <p className="ds-t-lead text-ink">{a.summary}</p>
          {a.body.map((p) => (
            <p key={p} className="ds-t-16 ds-c-2 mt-4">
              {p}
            </p>
          ))}
        </article>
        <div className="flex flex-col gap-6">
          {related.length > 0 && (
            <Panel title={k.related}>
              <ul role="list" className="flex flex-col gap-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/help/${r.slug}`} className="ds-link ds-ink ds-t-14">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          <ContactCard />
        </div>
      </div>
    </PortalShell>
  );
}

function ContactCard() {
  const k = C.help;
  return (
    <section className="ds-card bg-g-50 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <div>
        <h2 className="ds-t-16 ds-w-500 text-ink">{k.contactTitle}</h2>
        <p className="ds-t-12 ds-c-2 mt-0.5">{k.contactBody}</p>
      </div>
      <ButtonLink href="/contact" variant="secondary" size="md" className="shrink-0">
        <Icon name="i-envelope-simple" className="ds-ico" />
        {k.contact}
      </ButtonLink>
    </section>
  );
}
