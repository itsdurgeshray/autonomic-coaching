import Link from 'next/link';

const REASONS = [
  [
    'Your body needs time to respond.',
    'Some blood markers reflect the past two to three months, so we review your results at the start and then every three months, when real change can show.',
  ],
  [
    'Each change needs time to show a pattern.',
    'Two weeks is long enough to see whether a change is working before we adjust the next one, and changing one thing at a time shows what actually helps you.',
  ],
  [
    'New habits take months, not days, to become automatic.',
    'Missing a day doesn’t undo your progress, because repetition is what makes it stick.',
  ],
  [
    'Life will test the plan.',
    'Travel, deadlines and busy seasons happen, and a longer programme lets us adjust your plan through real life, not just ideal weeks.',
  ],
  [
    'The goal is your independence.',
    'Most people go through two to four rounds of learning, testing and adjusting before they can manage their health confidently on their own, so we plan for that rather than a single attempt.',
  ],
];

const TERMS = [
  [
    '6 months',
    3,
    'A focused concern, with time to calm your system, steady your routine and build a solid base.',
  ],
  [
    '12 months',
    5,
    'Concerns that have built up over years or involve several areas, with a full year of seasons, travel and work cycles, and room for treatment and adjustment.',
  ],
  [
    '18 months',
    7,
    'Complex, long-standing concerns, with time to work through each stage, adjust treatment carefully and help your progress hold.',
  ],
] as const;

export function HowLongCoachingLastsSection() {
  return (
    <section className="sec pt0" aria-labelledby="how-it-works-term-title">
      <div className="wrap">
        <div className="split-head">
          <h2 id="how-it-works-term-title">
            Your health is a strategy that needs time to prove itself
          </h2>
          <p className="lede">
            You wouldn’t judge a business strategy on one week’s figures. Your health works the same
            way: real change shows up as a trend over months, which is why every programme at
            Autonomic Coaching runs for a fixed term of 6, 12 or 18 months.
          </p>
        </div>
        <ol className="reasons">
          {REASONS.map(([t, d], i) => (
            <li key={t}>
              <span className="num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <h3 className="terms-title">Choosing your term</h3>
        <div className="terms">
          {TERMS.map(([term, reviews, body], i) => (
            <article key={term} className={i === 1 ? 'term on' : 'term'}>
              <p className="term-n">{term}</p>
              <p className="term-r">
                <strong>{reviews}</strong> investigative reviews
              </p>
              <p className="term-b">{body}</p>
            </article>
          ))}
        </div>
        <div className="terms-note">
          <p>
            Justin will help you choose the right term on your discovery call. No specific outcome
            is guaranteed, but every term is designed to give your body the time it needs.
          </p>
          <p>
            Your programme fee depends on the term you choose and is paid upfront in USD. All three
            programme options and their fees are shown on the request form before your discovery
            call. <Link href="/terms">Cancellation Policy</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
