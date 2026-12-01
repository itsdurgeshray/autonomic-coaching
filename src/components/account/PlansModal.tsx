'use client';

import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import { requestCoaching } from '@/content/requestCoaching';

/** "What's included" link that opens a native dialog comparing the three coaching plans side by side */
export function PlansModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const s3 = requestCoaching.step3;
  const c = s3.how.compare;
  const plans = s3.options.plans;

  /* A click on the dimmed backdrop closes it; Esc and the close button are built in */
  useEffect(() => {
    const d = ref.current;
    const onClick = (e: MouseEvent) => e.target === d && d?.close();
    d?.addEventListener('click', onClick);
    return () => d?.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <button
        type="button"
        className="ds-link ds-ink ds-t-14 mt-5 inline-flex items-center gap-1.5"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <Icon name="i-info" className="ds-ico text-[16px]" />
        {s3.how.more}
      </button>
      <dialog ref={ref} aria-labelledby="plans-title" className="plans-dialog">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="plans-title" className="ds-t-title">
              {c.title}
            </h2>
            <p className="ds-t-14 ds-c-2 mt-1 max-w-[56ch]">{c.intro}</p>
          </div>
          <button
            type="button"
            className="ds-btn ds-btn-ghost ds-btn-icon shrink-0"
            onClick={() => ref.current?.close()}
            aria-label={c.close}
          >
            <Icon name="i-x" className="ds-ico text-[18px]" />
          </button>
        </div>

        <div className="ds-table-wrap mt-6">
          <table className="ds-table [table-layout:fixed] max-sm:[&_td]:text-[12px] max-sm:[&_th]:text-[12px]">
            <colgroup>
              <col className="w-[34%] sm:w-[40%]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="!pl-3 sm:!pl-4">
                  {c.rowHead}
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className="ds-r !px-1.5 !whitespace-nowrap sm:!px-4">
                    {p.length.split(' ')[0]}
                    <span className="max-sm:sr-only">
                      {' '}
                      {p.length.split(' ').slice(1).join(' ')}
                    </span>
                    <span aria-hidden="true" className="sm:hidden">
                      {' '}
                      mo
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.label}>
                  <th
                    scope="row"
                    className="ds-w-500 text-ink min-w-[120px] !bg-transparent ![letter-spacing:normal] !whitespace-normal !normal-case"
                  >
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={plans[i].id} className="ds-r ds-num !px-1.5 sm:!px-4">
                      {v === true ? (
                        <>
                          <Icon name="check" className="ds-ico text-g-700 inline text-[16px]" />
                          <span className="sr-only">{c.included}</span>
                        </>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="ds-w-500 text-ink min-w-[120px] !bg-transparent ![letter-spacing:normal] !whitespace-normal !normal-case"
                >
                  {c.feeLabel}
                </th>
                {plans.map((p) => (
                  <td
                    key={p.id}
                    className="ds-r ds-num ds-w-500 text-ink !px-1.5 !whitespace-normal sm:!px-4"
                  >
                    {p.fee.replace(/^Coaching fee\s*USD\s*/, '')}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="ds-t-12 ds-c-2 mt-4">{s3.how.review}</p>
        <p className="ds-t-12 ds-c-2 mt-2">{s3.options.note}</p>
      </dialog>
    </>
  );
}
