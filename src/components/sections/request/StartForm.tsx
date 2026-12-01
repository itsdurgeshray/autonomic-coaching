'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { requestLanding } from '@/content/requestLanding';

export type StartFormProps = { className?: string };

/** Step 1, question 1 of Request Coaching on the page itself; Continue carries the answer into the full form */
export function StartForm({ className }: StartFormProps) {
  const f = requestLanding.form;
  const router = useRouter();
  const [pick, setPick] = useState('');
  const uid = useId();

  return (
    <form
      className={cn(
        'border-line-2 w-full max-w-[640px] rounded-[24px] border bg-white p-6 text-left shadow-[0_30px_60px_-30px_rgba(2,39,33,.28)] md:p-10',
        className,
      )}
      onSubmit={(e) => {
        e.preventDefault();
        if (pick) router.push(`/request-coaching?reason=${pick}`);
      }}
    >
      <p className="text-12 text-g-700 font-medium tracking-[1.2px] uppercase">{f.eyebrow}</p>
      <h2 className="mt-2 !text-[28px] !leading-[36px] md:!text-[32px] md:!leading-[40px]">
        {f.title}
      </h2>
      <p className="text-14 text-ink-2 mt-2">{f.step}</p>
      <fieldset className="mt-6">
        <legend className="text-16 text-ink font-medium">{f.question}</legend>
        <p className="text-14 text-ink-3">{f.help}</p>
        <div className="mt-3 grid gap-2">
          {f.options.map((o) => {
            const isOn = pick === o.id;
            return (
              <label
                key={o.id}
                className={cn(
                  'flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[12px] border px-4 py-3 transition-colors',
                  isOn
                    ? 'border-g-600 bg-g-50 shadow-[inset_0_0_0_1px_var(--g-600)]'
                    : 'border-line hover:border-n-300',
                )}
              >
                <input
                  type="radio"
                  name={uid}
                  value={o.id}
                  checked={isOn}
                  onChange={() => setPick(o.id)}
                  className="accent-g-700 size-[18px] shrink-0"
                />
                <span className="text-16 text-ink">{o.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <button
        type="submit"
        className="btn btn-primary mt-6 w-full justify-center sm:w-auto"
        disabled={!pick}
      >
        {f.cta} <Icon name="arrow" />
      </button>
      <p className="text-12 text-ink-3 mt-4 flex items-start gap-2">
        <Icon name="i-lock-simple" className="fill-g-700 mt-1 size-3.5 shrink-0" />
        {f.note}
      </p>
    </form>
  );
}
