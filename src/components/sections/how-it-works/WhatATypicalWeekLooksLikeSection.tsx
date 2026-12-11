import { Icon, type IconProps } from '@/components/ui/Icon';

const MONTH: { icon: IconProps['name']; text: string }[] = [
  { icon: 'i-calendar-check', text: 'Four lifestyle coaching sessions.' },
  {
    icon: 'i-brain',
    text: 'Two pathophysiological and biopsychosocial (body, mind and life) coaching reviews.',
  },
  { icon: 'i-bowl-food', text: 'A dietary programme adjusted as you progress.' },
  {
    icon: 'i-whatsapp-logo',
    text: 'WhatsApp support from Monday to Friday, 08:00–17:00 CAT. Messages are acknowledged within one business day. This is not an emergency service.',
  },
];

/* Sample scores for the illustration only */
const MARKERS = [
  ['Sleep and recovery', 7],
  ['Calm and stress recovery', 6],
  ['Energy and daily capacity', 5],
  ['Digestion', 8],
  ['Activity and exertion tolerance', 6],
  ['Mood', 7],
  ['Participation in daily life', 8],
] as const;

export function WhatATypicalWeekLooksLikeSection() {
  return (
    <section className="sec pt0" aria-labelledby="how-it-works-month-title">
      <div className="wrap">
        <div className="week">
          <div className="month">
            <p className="month-k">Every month includes</p>
            <ul role="list">
              {MONTH.map((m) => (
                <li key={m.text}>
                  <span className="month-ic">
                    <Icon name={m.icon} className="pi" />
                  </span>
                  {m.text}
                </li>
              ))}
            </ul>
            <div className="month-q">
              <span className="month-ic">
                <Icon name="i-stethoscope" className="pi" />
              </span>
              <span>
                <strong>Every three months</strong>A medical review and oversight with our
                collaborating licensed doctor.
              </span>
            </div>
          </div>
          <div>
            <h2 id="how-it-works-month-title">Your coaching adapts as your needs change</h2>
            <p className="body">
              Each month combines one-to-one coaching, biopsychosocial reviews and ongoing
              adjustments to explore how your health responds to everyday demands and how your
              guidance may need to evolve.
            </p>
          </div>
        </div>

        <div className="markers">
          <div>
            <h3>We measure seven markers of your wellbeing</h3>
            <p className="body">
              Every two weeks you score seven markers, from sleep to participation in daily life. We
              set these against your test results and tracking data to see which changes move
              together. Two weeks gives each change time to show a pattern before we adjust the next
              one.
            </p>
            <p className="body">
              These markers are tracked against your own baseline to help you and Justin identify
              patterns and discuss changes over time. They’re intended to support coaching, not
              diagnose health conditions or measure clinical outcomes.
            </p>
          </div>
          <div className="mk-card">
            <p className="month-k">During each review, rated 0 to 10</p>
            <ul role="list">
              {MARKERS.map(([name, v]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className="mk-bar" aria-hidden="true">
                    <i style={{ width: `${v * 10}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="observe">
          <div className="obs-main">
            <h3>Your observations shape your coaching</h3>
            <p className="body">
              Your experience is considered alongside the information gathered through tests and
              tracking. You’ll discuss what’s changing, understand why recommendations are being
              made and help shape the decisions that follow.
            </p>
            <p className="body">
              Travel, deadlines, training and other demands can all influence your health. Your
              coaching takes these circumstances into account and adapts as your needs change.
            </p>
          </div>
          <div className="obs-card">
            <span className="month-ic">
              <Icon name="i-calendar-blank" className="pi" />
            </span>
            <h4>Review schedule</h4>
            <ul role="list">
              <li>Biopsychosocial reviews: Monday or Friday.</li>
              <li>Investigative reviews: Wednesday.</li>
              <li>Sessions are scheduled in CAT (UTC+2).</li>
            </ul>
          </div>
          <div className="obs-card">
            <span className="month-ic">
              <Icon name="i-heartbeat" className="pi" />
            </span>
            <h4>Devices that may be used for tracking</h4>
            <ul role="list">
              <li>Oura Ring 5.</li>
              <li>FreeStyle Libre 3 Plus.</li>
              <li>Kinsa QuickCare thermometer.</li>
            </ul>
            <p>
              These devices are not included in the programme fee. If you already use suitable
              equipment, it may be possible to use that instead.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
