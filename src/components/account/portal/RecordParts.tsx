'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { Status } from '@/content/portal';

const TONE: Record<Status, string> = {
  Upcoming: 'ds-info',
  Processing: 'ds-warning',
  Pending: 'ds-warning',
  Shipped: 'ds-info',
  Active: 'ds-success',
  Completed: 'ds-success',
  Delivered: 'ds-success',
  Paid: 'ds-success',
  Ended: '',
  Cancelled: '',
  Refunded: '',
  'Partly charged': 'ds-warning',
};

/** Design system badge, coloured by what the status means */
export function StatusBadge({ status }: { status: Status }) {
  return <span className={cn('ds-badge ds-pill', TONE[status])}>{status}</span>;
}

export type RecordRow = {
  id: string;
  href: string;
  title: string;
  sub?: string;
  cells: React.ReactNode[];
};

/**
 * A list of records: a table from 768px, stacked cards on phones. The first column is the title;
 * the rest are labelled cells. The whole row opens the record.
 */
export function RecordList({
  cols,
  rows,
  view,
}: {
  cols: string[];
  rows: RecordRow[];
  view: string;
}) {
  const grid = 'md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_48px]';
  return (
    <section className="ds-card overflow-hidden">
      <div
        aria-hidden="true"
        className={cn(
          'ds-t-12 ds-c-3 border-line-2 hidden gap-4 border-b px-6 py-3 uppercase md:grid',
          grid,
        )}
      >
        {cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
        <span />
      </div>
      <ul role="list">
        {rows.map((r) => (
          <li key={r.id} className="border-line-2 border-b last:border-b-0">
            <Link
              href={r.href}
              className={cn(
                'hover:bg-page group grid grid-cols-2 items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors md:gap-4 md:px-6',
                grid,
              )}
            >
              <span className="col-span-2 min-w-0 md:col-span-1">
                <span className="ds-t-16 ds-w-500 text-ink block">{r.title}</span>
                {r.sub && <span className="ds-t-12 ds-c-3 block">{r.sub}</span>}
              </span>
              {r.cells.map((c, i) => (
                <span key={cols[i + 1]} className="ds-t-14 ds-c-2 ds-num min-w-0">
                  <span className="ds-t-12 ds-c-3 block md:hidden">{cols[i + 1]}</span>
                  {c}
                </span>
              ))}
              <span className="hidden justify-end md:flex">
                <Icon
                  name="arrow"
                  className="ds-ico text-g-700 transition-transform group-hover:translate-x-0.5"
                />
                <span className="sr-only">
                  {view} {r.title}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Key facts of a record as a definition grid */
export function Facts({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
      {items.map((f) => (
        <div key={f.label} className="min-w-0">
          <dt className="ds-t-12 ds-c-3">{f.label}</dt>
          <dd className="ds-t-14 text-ink ds-num mt-0.5">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Line items of a record in the design system table */
export function ItemTable({
  cols,
  rows,
  numericFrom = 99,
  foot,
}: {
  cols: string[];
  rows: React.ReactNode[][];
  /** Columns from this index are right-aligned numbers */
  numericFrom?: number;
  foot?: { label: string; value: string; isStrong?: boolean }[];
}) {
  return (
    <div className="ds-table-wrap">
      <table className="ds-table">
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th key={c} scope="col" className={i >= numericFrom ? 'ds-r' : undefined}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              {r.map((c, i) => (
                <td
                  key={cols[i]}
                  className={cn(
                    '!whitespace-normal',
                    i === 0 && 'text-ink',
                    i >= numericFrom && 'ds-r ds-num ds-w-500 text-ink',
                  )}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
          {foot?.map((f) => (
            <tr key={f.label}>
              <td
                colSpan={cols.length - 1}
                className={cn('ds-r', f.isStrong ? 'ds-w-500 text-ink' : 'ds-c-2')}
              >
                {f.label}
              </td>
              <td className={cn('ds-r ds-num', f.isStrong && 'ds-w-500 text-ink')}>{f.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A titled card section on a detail page */
export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="ds-card p-5 md:p-6">
      <h2 className="ds-t-16 ds-w-500 text-ink mb-1">{title}</h2>
      {children}
    </section>
  );
}

/** Search, status and sort above a list, as in the client area designs */
export function FilterBar({
  q,
  onQ,
  placeholder,
  statuses,
  status,
  onStatus,
  sort,
  onSort,
}: {
  q: string;
  onQ: (v: string) => void;
  placeholder: string;
  statuses: string[];
  status: string;
  onStatus: (v: string) => void;
  sort: 'new' | 'old';
  onSort: (v: 'new' | 'old') => void;
}) {
  return (
    <div className="ds-card grid gap-3 p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] md:p-5">
      <label className="ds-field ds-compact">
        <span className="ds-t-12 ds-c-2">Search</span>
        <span className="relative block">
          <Icon
            name="i-magnifying-glass"
            className="ds-ico ds-c-3 absolute top-1/2 left-3 -translate-y-1/2 text-[16px]"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => onQ(e.target.value)}
            placeholder={placeholder}
            className="ds-input !pl-9"
          />
        </span>
      </label>
      <label className="ds-field ds-compact">
        <span className="ds-t-12 ds-c-2">Status</span>
        <select value={status} onChange={(e) => onStatus(e.target.value)} className="ds-select">
          <option value="">All statuses</option>
          {statuses.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="ds-field ds-compact">
        <span className="ds-t-12 ds-c-2">Sort by</span>
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value as 'new' | 'old')}
          className="ds-select"
        >
          <option value="new">Newest first</option>
          <option value="old">Oldest first</option>
        </select>
      </label>
    </div>
  );
}

/** Next consultation with a live countdown, shown above consultations and transactions */
export function UpcomingBanner({ title, at, href }: { title: string; at: string; href: string }) {
  /* Worked out once on mount, in the browser (these pages render behind RequireSession) */
  const [now] = useState(() => Date.now());
  const ms = Math.max(0, new Date(at).getTime() - now);
  const d = Math.floor(ms / 864e5);
  const h = Math.floor((ms % 864e5) / 36e5);
  const m = Math.floor((ms % 36e5) / 6e4);
  return (
    <section className="ds-card border-g-100 flex flex-col gap-4 overflow-hidden bg-[linear-gradient(120deg,var(--g-50),var(--card)_60%)] p-5 sm:flex-row sm:items-center md:px-6">
      <div className="flex gap-2" aria-label={`Starts in ${d} days ${h} hours ${m} minutes`}>
        {[
          [d, 'days'],
          [h, 'hrs'],
          [m, 'min'],
        ].map(([v, l]) => (
          <span
            key={l}
            className="bg-card border-line-2 flex w-14 flex-col items-center rounded-[10px] border py-2"
          >
            <span className="ds-t-title ds-num text-ink">{v}</span>
            <span className="ds-t-12 ds-c-3">{l}</span>
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p className="ds-t-12 text-g-700">Upcoming consultation</p>
        <p className="ds-t-16 ds-w-500 text-ink">{title}</p>
      </div>
      <Link href={href} className="ds-btn ds-btn-secondary shrink-0">
        View details
      </Link>
    </section>
  );
}

/** One record as a card: header line, body with icon and facts, actions on the right */
export function RecordCard({
  head,
  badge,
  meta,
  icon,
  title,
  lines,
  actions,
}: {
  head: React.ReactNode;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  icon: React.ComponentProps<typeof Icon>['name'];
  title: React.ReactNode;
  lines: React.ReactNode[];
  actions: React.ReactNode;
}) {
  return (
    <article className="ds-card overflow-hidden">
      <div className="bg-page border-line-2 flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <span className="ds-t-14 ds-w-500 text-ink">{head}</span>
          {badge}
        </div>
        {meta && <span className="ds-t-12 ds-c-2">{meta}</span>}
      </div>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start md:px-6">
        <span className="bg-g-50 text-g-700 grid size-14 shrink-0 place-items-center rounded-[12px]">
          <Icon name={icon} className="ds-ico text-[24px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="ds-t-16 ds-w-500 text-ink">{title}</p>
          {lines.map((l, i) => (
            <p key={i} className="ds-t-14 ds-c-2 mt-0.5">
              {l}
            </p>
          ))}
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:w-[200px]">{actions}</div>
      </div>
    </article>
  );
}

/** Dated events, newest at the bottom; events without a time are still to come */
export function Timeline({ items }: { items: { label: string; at?: string; note?: string }[] }) {
  return (
    <ol className="flex flex-col">
      {items.map((e, i) => {
        const isDone = !!e.at;
        return (
          <li key={e.label + i} className="relative flex gap-3 pb-5 last:pb-0">
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-5 bottom-0 left-[9px] w-px',
                  isDone ? 'bg-g-300' : 'bg-line',
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                'relative mt-0.5 grid size-[19px] shrink-0 place-items-center rounded-full border',
                isDone ? 'border-g-600 bg-g-600 text-white' : 'border-line-strong bg-card',
              )}
            >
              {isDone && <Icon name="check" className="ds-ico text-[11px]" />}
            </span>
            <span className="min-w-0">
              <span className={cn('ds-t-14 block', isDone ? 'ds-w-500 text-ink' : 'ds-c-3')}>
                {e.label}
              </span>
              {(e.note || e.at) && (
                <span className="ds-t-12 ds-c-3 block">
                  {[
                    e.note,
                    e.at &&
                      new Date(e.at).toLocaleString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      }),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
