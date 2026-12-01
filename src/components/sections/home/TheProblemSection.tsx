import { Icon } from '@/components/ui/Icon';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function TheProblemSection() {
  return (
    <section className="problem sec pt0" aria-labelledby="home-theproblem-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="problem-head">
          <div className="problem-copy">
            <SiteEyebrow>The problem</SiteEyebrow>
            <h2 id="home-theproblem-title">
              Fatigue, brain fog, poor sleep and gut issues all have a root cause.{' '}
              <span className="find">We find it.</span>
            </h2>
            <p className="quote">“Normal” labs don’t mean you’re well.</p>
            <p className="sr-only">
              Energy that crashes mid-afternoon. Focus that slips when it matters most. Restless
              nights, digestive issues, weight that won’t shift.
            </p>
          </div>
          <div className="labs" aria-hidden="true">
            <div className="lab-card">
              <div className="lab-top">
                <span>Your lab results</span>
                <span className="lab-ok">All in range</span>
              </div>
              <ul>
                {['Thyroid (TSH)', 'Ferritin', 'Fasting glucose', 'Vitamin D', 'Cortisol'].map(
                  (m, i) => (
                    <li key={m}>
                      <span>{m}</span>
                      <span className="lab-bar">
                        <i style={{ left: `${[46, 38, 55, 42, 50][i]}%` }} />
                      </span>
                      <span className="lab-n">
                        <Icon name="check" className="pi" />
                        Normal
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="feel-card">
              <p className="feel-k">How you actually feel</p>
              <ul>
                {[
                  'Energy that crashes mid-afternoon',
                  'Focus that slips when it matters most',
                  'Restless nights',
                  'Digestive issues',
                  'Weight that won’t shift',
                ].map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>{' '}
        <p className="deeper">
          We look deeper at{' '}
          <span className="nw">
            <span className="chip">
              <span className="ci">
                <Icon name="i-drop-half" className="pi" />
              </span>
              hormones
            </span>
            ,
          </span>{' '}
          <span className="nw">
            <span className="chip">
              <span className="ci">
                <Icon name="i-plant" className="pi" />
              </span>
              gut health
            </span>
            ,
          </span>{' '}
          <span className="chip">
            <span className="ci">
              <Icon name="i-fire" className="pi" />
            </span>
            metabolism
          </span>{' '}
          and{' '}
          <span className="chip">
            <span className="ci">
              <Icon name="i-wave-sine" className="pi" />
            </span>
            stress patterns
          </span>{' '}
          to find what’s actually holding you back, then build a plan to fix it.
        </p>{' '}
      </div>{' '}
    </section>
  );
}
