'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { requestLanding } from '@/content/requestLanding';

/**
 * Step 1, question 1 of Request Coaching, in the home page's "Is this for you?" card.
 * Continue carries the answer into the full form. One answer: pressing a choice releases the others.
 */
export function StartForm({ id }: { id: string }) {
  const f = requestLanding.form;
  const router = useRouter();
  const [pick, setPick] = useState('');
  return (
    <div className="fit-card">
      <div className="fit-img">
        <Image
          src="/images/client-founder-portrait.jpg"
          alt="A company founder in a navy blazer, composed but tired"
          width={776}
          height={970}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <form
        className="fit-main"
        onSubmit={(e) => {
          e.preventDefault();
          if (pick) router.push(`/request-coaching?reason=${pick}`);
        }}
      >
        <p className="rq-step">{f.step}</p>
        <h3 id={`${id}-q`}>{f.question}</h3>
        <div className="checks" role="group" aria-labelledby={`${id}-q`}>
          {f.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className="check"
              aria-pressed={pick === o.id}
              onClick={() => setPick(o.id)}
            >
              <span className="box-c">
                <Icon name="check" />
              </span>
              {o.label}
            </button>
          ))}
        </div>
        <div className="fit-foot">
          <button type="submit" className="btn btn-primary" disabled={!pick}>
            {f.cta} <Icon name="arrow" />
          </button>
          <p className="rq-note">{f.note}</p>
        </div>
      </form>
    </div>
  );
}
