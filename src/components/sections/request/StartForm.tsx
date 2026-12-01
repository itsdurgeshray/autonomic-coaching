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
        'text-ink relative w-full max-w-[600px] rounded-[28px] bg-white p-6 text-left shadow-[0_2px_4px_rgba(2,10,29,.04),0_40px_80px_-32px_rgba(1,19,15,.45)] md:p-10',
        className,
      )}
      onSubmit={(e) => {
        e.preventDefault();
        if (pick) router.push(`/request-coaching?reason=${pick}`);
      }}
    >
      <p className="text-12 text-g-700 font-medium tracking-[1.2px] uppercase">{f.eyebrow}</p>
      <h2 className="mt-3 !text-[24px] !leading-[32px] !font-normal md:!text-[28px] md:!leading-[36px]">
        {f.title}
      </h2>
      <p className="text-14 text-ink-2 mt-2">{f.step}</p>
      <fieldset className="m-0 mt-6 min-w-0 border-0 p-0">
        <legend className="text-16 text-ink p-0 font-medium">{f.question}</legend>
        <p className="text-14 text-ink-3">{f.help}</p>
        <div className="mt-3 grid gap-2">
          {f.options.map((o) => {
            const isOn = pick === o.id;
            return (
              <label
                key={o.id}
                className={cn(
                  'flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[14px] px-4 py-3 transition-[background-color,box-shadow] duration-200',
                  isOn
                    ? 'bg-g-50 shadow-[inset_0_0_0_1.5px_var(--g-600)]'
                    : 'bg-page hover:bg-mist',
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
        className="btn btn-primary mt-6 w-full justify-center !rounded-full sm:w-auto"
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
