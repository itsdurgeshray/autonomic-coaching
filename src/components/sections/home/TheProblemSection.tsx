import { Icon } from '@/components/ui/Icon';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

const ADVICE = ['Nutrition', 'Supplements', 'Sleep', 'Stress'];
const POS = [46, 38, 55, 42];

const SHAPES = [
  ['Your body', '(pathophysiology): how it produces, regulates and recovers energy.'],
  ['Your mind', '(biopsychosocial): your stress load, beliefs, workload and relationships.'],
  [
    'Your life',
    '(ecological): what shifts around you, such as travel, time zones, seasons and business cycles.',
  ],
];

export function TheProblemSection() {
  return (
    <section className="problem sec pt0" aria-labelledby="home-theproblem-title">
      <div className="wrap">
        <div className="problem-head">
          <div className="problem-copy">
            <SiteEyebrow>The problem</SiteEyebrow>
            <h2 id="home-theproblem-title">
              Generic health advice doesn’t account for individual differences
            </h2>
            <p className="quote">What works for someone else may not work the same way for you.</p>
            <p className="body">
              From nutrition and supplements to sleep and stress, health advice is everywhere, but
              rarely considers the individual. A recommendation can be well supported by research
              and still not be right for you, because three things shape how your body responds:
            </p>
          </div>
          <div className="labs">
            <div className="lab-card" aria-hidden="true">
              <div className="lab-top">
                <span>General health advice</span>
                <span className="lab-ok">Well supported</span>
              </div>
              <ul>
                {ADVICE.map((m, i) => (
                  <li key={m}>
                    <span>{m}</span>
                    <span className="lab-bar">
                      <i style={{ left: `${POS[i]}%` }} />
                    </span>
                    <span className="lab-n">
                      <Icon name="check" className="pi" />
                      Researched
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="feel-card">
              <p className="feel-k">What shapes how your body responds</p>
              <ul>
                {SHAPES.map(([t, d]) => (
                  <li key={t}>
                    <strong>{t}</strong> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="deeper-wrap">
          <p className="deeper-pre">
            That’s why the same symptom may have different contributing factors in different people.
          </p>
          <p className="deeper">
            Autonomic Coaching looks at{' '}
            <span className="chip">
              <span className="ci">
                <Icon name="i-circles-three" className="pi" />
              </span>
              the whole picture
            </span>{' '}
            to help you make more informed decisions about your health.
          </p>
        </div>
      </div>
    </section>
  );
}
