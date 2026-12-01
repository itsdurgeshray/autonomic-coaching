'use client';

import { useState } from 'react';
import { BodyFigure } from '@/components/account/BodyFigure';
import { PortalShell } from '@/components/account/PortalShell';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { reportCopy as C } from '@/content/report';
import {
  buildReport,
  type Criticality,
  type Report,
  type ReportSystem,
} from '@/lib/assessment/report';

/* Red for high, the design system's warning orange for moderate, green for low */
const TONE: Record<Criticality, { text: string; bar: string; badge: string }> = {
  high: { text: 'text-danger', bar: 'bg-danger', badge: 'ds-badge ds-danger' },
  moderate: { text: 'text-warning', bar: 'bg-[#ef8a4c]', badge: 'ds-badge ds-warning' },
  low: { text: 'text-g-700', bar: 'bg-g-600', badge: 'ds-badge ds-success' },
};
const ACK = 'ac-report-ack';
const RANK: Record<Criticality, number> = { high: 0, moderate: 1, low: 2 };
const REGIONS = {
  head: ['glands', 'adrenal'],
  torso: ['digest', 'gut', 'systems', 'sugar'],
  legs: ['diet', 'nutrients'],
};

function worst(systems: ReportSystem[], ids: string[]): Criticality | 'none' {
  const list = systems.filter((s) => ids.includes(s.id) && s.items.length);
  if (!list.length) return 'none';
  return list.sort((a, b) => RANK[a.criticality] - RANK[b.criticality])[0].criticality;
}

/** Wellness report, laid out as in the report design: score, figure and priorities, then every system */
export function WellnessReport() {
  /* Rendered behind RequireSession, so the saved assessment is read on first render */
  const [r] = useState<Report>(() => buildReport());
  const [open, setOpen] = useState<string | null>(null);
  const scored = r.systems.filter((s) => s.items.length);
  const [isAck, setIsAck] = useState(() => {
    try {
      return window.sessionStorage.getItem(ACK) === '1';
    } catch {
      return false;
    }
  });

  if (!scored.length) {
    return (
      <PortalShell title={C.title} back={C.back}>
        <section className="ds-card flex flex-col items-center p-8 text-center md:p-12">
          <span className="bg-g-50 text-g-700 grid size-12 place-items-center rounded-full">
            <Icon name="i-list-checks" className="ds-ico text-[22px]" />
          </span>
          <h2 className="ds-t-title mt-4">{C.incomplete.title}</h2>
          <p className="ds-t-14 ds-c-2 mt-1 max-w-[44ch]">{C.incomplete.body}</p>
          <ButtonLink href="/assessment" size="lg" className="mt-6">
            {C.incomplete.cta}
          </ButtonLink>
        </section>
      </PortalShell>
    );
  }

  if (!isAck) {
    const m = C.disclaimer_modal;
    return (
      <PortalShell title={C.title} intro={C.intro} back={C.back}>
        <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(2,10,29,.45)] p-4 backdrop-blur-[2px]">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="ack-title"
            className="bg-card w-full max-w-[520px] animate-[rise_.3s_var(--ease)_both] rounded-[20px] p-6 shadow-[0_40px_80px_-30px_rgba(2,10,29,.4)] md:p-8"
          >
            <span className="bg-b-25 text-b-700 grid size-11 place-items-center rounded-full">
              <Icon name="i-info" className="ds-ico text-[20px]" />
            </span>
            <h2 id="ack-title" className="ds-t-title mt-4">
              {m.title}
            </h2>
            {m.body.map((b) => (
              <p key={b} className="ds-t-14 ds-c-2 mt-3">
                {b}
              </p>
            ))}
            <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
              <Button
                size="lg"
                onClick={() => {
                  try {
                    window.sessionStorage.setItem(ACK, '1');
                  } catch {
                    /* still shows the report for this visit */
                  }
                  setIsAck(true);
                }}
              >
                {m.agree}
              </Button>
              <ButtonLink href="/account" variant="ghost" size="lg">
                {m.decline}
              </ButtonLink>
            </div>
          </section>
        </div>
      </PortalShell>
    );
  }

  const tone = TONE[r.band];
  const groups = (['high', 'moderate', 'low'] as Criticality[]).map((c) => ({
    c,
    list: scored.filter((s) => s.criticality === c).sort((a, b) => b.score - a.score),
  }));

  return (
    <PortalShell title={C.title} intro={C.intro} back={C.back} isOverlap>
      <section className="ds-card ds-raised p-4 md:p-8">
        <div className="bg-page grid items-center gap-6 rounded-[16px] p-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:p-6">
          <div className="text-center">
            <p className="ds-t-h3 text-ink">{C.overall}</p>
            <p
              className={cn('ds-num mt-3 text-[64px] leading-[72px] tracking-[-0.03em]', tone.text)}
            >
              {r.overall}
              <span className="ds-c-3 text-[28px] leading-[36px]">{C.outOf}</span>
            </p>
            <p className={cn('ds-t-title mt-1', tone.text)}>{C.band[r.band]}</p>
          </div>
          <div className="hidden justify-center md:flex">
            <BodyFigure
              upper={worst(scored, [...REGIONS.head, ...REGIONS.torso])}
              lower={worst(scored, REGIONS.legs)}
            />
          </div>
          <ul role="list" aria-label={C.priorities} className="flex flex-col gap-2.5">
            {groups.map((g) => (
              <li key={g.c} className="border-line-2 bg-card rounded-[12px] border px-4 py-2.5">
                <div className="flex items-start justify-between gap-3">
                  <ul role="list" className="min-w-0">
                    {g.list.length ? (
                      g.list.map((x) => (
                        <li key={x.id} className="ds-t-14 text-ink leading-[24px]">
                          {x.name}
                        </li>
                      ))
                    ) : (
                      <li className="ds-t-14 ds-c-3 leading-[24px]">None</li>
                    )}
                  </ul>
                  <span
                    className={cn('ds-t-12 ds-w-500 mt-0.5 shrink-0 uppercase', TONE[g.c].text)}
                  >
                    {C.priority[g.c]}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="max-w-[60ch]">
            <h2 className="ds-t-h3 text-ink">{C.meansTitle}</h2>
            <p className="ds-t-14 ds-c-2 mt-2">{C.means[r.band]}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 md:w-[260px]">
            <ButtonLink href="/book" size="xl" isBlock>
              <Icon name="i-calendar-check" className="ds-ico" />
              {C.book}
            </ButtonLink>
            <Button variant="secondary" size="xl" isBlock onClick={() => window.print()}>
              <Icon name="i-clipboard-text" className="ds-ico" />
              {C.print}
            </Button>
          </div>
        </div>
        <p className="bg-page border-line-2 ds-t-12 ds-c-2 mt-6 flex items-start justify-center gap-2 rounded-[12px] border px-4 py-3 text-center">
          <Icon name="i-info" className="ds-ico mt-0.5 shrink-0 text-[14px]" />
          {C.disclaimer}
        </p>
      </section>

      <section aria-label={C.table.system} className="ds-card overflow-hidden">
        <div
          aria-hidden="true"
          className="ds-t-12 ds-c-3 border-line-2 bg-page hidden grid-cols-[minmax(0,1.2fr)_minmax(0,2.4fr)_72px_120px_120px] gap-6 border-b px-6 py-4 uppercase md:grid"
        >
          <span>{C.table.system}</span>
          <span>{C.table.level}</span>
          <span className="text-center">{C.table.score}</span>
          <span>{C.table.criticality}</span>
          <span className="text-right">{C.table.details}</span>
        </div>
        <ul role="list">
          {r.systems.map((s) => {
            const t = TONE[s.criticality];
            const isOpen = open === s.id;
            const panel = `rp-${s.id}`;
            return (
              <li key={s.id} className="border-line-2 border-b last:border-b-0">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-5 py-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2.4fr)_72px_120px_120px] md:px-6 md:py-5">
                  <div className="min-w-0">
                    {C.groups[s.id] && <p className="ds-t-12 ds-c-3">{C.groups[s.id]}</p>}
                    <p className="ds-t-16 ds-w-500 text-ink">{s.name}</p>
                  </div>
                  <div
                    className="bg-n-100 relative col-span-2 h-2 rounded-full md:col-span-1"
                    role="meter"
                    aria-label={`${s.name} level`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={s.score}
                  >
                    <i
                      className={cn('absolute inset-y-0 left-0 rounded-full', t.bar)}
                      style={{ width: `${s.score}%` }}
                    />
                    <i
                      aria-hidden="true"
                      className="border-line absolute top-1/2 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-white shadow-[0_1px_3px_rgba(2,10,29,.25)]"
                      style={{ left: `${Math.min(98, Math.max(2, s.score))}%` }}
                    >
                      <i className={cn('block size-2.5 rounded-full', t.bar)} />
                    </i>
                  </div>
                  <p
                    className={cn(
                      'ds-t-title ds-num col-start-2 row-start-1 text-center md:col-start-auto md:row-auto',
                      t.text,
                    )}
                  >
                    {s.score}
                  </p>
                  <p className="max-md:hidden">
                    <span className={cn(t.badge, 'ds-pill uppercase')}>
                      {C.criticality[s.criticality]}
                    </span>
                  </p>
                  <div className="col-span-2 flex items-center justify-between md:col-span-1 md:justify-end">
                    <span className={cn(t.badge, 'ds-pill uppercase md:hidden')}>
                      {C.criticality[s.criticality]}
                    </span>
                    <button
                      type="button"
                      className="ds-link ds-ink ds-t-14 uppercase"
                      aria-expanded={isOpen}
                      aria-controls={panel}
                      onClick={() => setOpen(isOpen ? null : s.id)}
                    >
                      {isOpen ? C.table.hide : C.table.view}
                      <span className="sr-only"> {s.name}</span>
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div id={panel} className="px-5 pb-6 md:px-6">
                    {s.items.length ? (
                      <div className="ds-table-wrap">
                        <table className="ds-table [table-layout:fixed]">
                          <thead>
                            <tr>
                              <th scope="col" className="!text-center">
                                {C.table.item}
                              </th>
                              <th scope="col" className="border-line-2 border-l !text-center">
                                {C.table.response}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {s.items.map((it) => (
                              <tr key={it.item}>
                                <td className="ds-w-500 text-ink !whitespace-normal">{it.item}</td>
                                <td className="ds-c-2 border-line-2 border-l !whitespace-normal">
                                  {it.response}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="ds-t-14 ds-c-2">{C.table.none}</p>
                    )}
                    <p className="ds-t-14 ds-c-2 mt-4 text-right uppercase">
                      {C.table.burden}:{' '}
                      <b className={cn('ds-num ds-w-500', t.text)}>{s.burden.toFixed(2)}</b>
                      <span className="ds-num text-ink">/3.00</span>
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </PortalShell>
  );
}
