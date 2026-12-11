import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

const STEPS = [
  [
    'Start with a short assessment',
    'Answer seven questions in about two minutes. You don’t need any test results.',
  ],
  [
    'Share your details',
    'Provide your contact details and the necessary consent for the Autonomic Coaching team to contact you about your application.',
  ],
  [
    'Understand the programme before committing',
    'We’ll explain how coaching works, what each programme includes and its fees, so you can decide whether the timing and commitment are right for you.',
  ],
  [
    'Book your discovery call with Justin',
    'Log in to your client area and book a free 30-minute video call with Justin, available on Tuesdays. You can complete an optional health assessment beforehand to provide additional context.',
  ],
  [
    'Begin your coaching journey',
    'If it’s a good fit, you’ll receive a contract and itemised quotation to review before committing. Once onboarding is complete, a baseline review establishes your initial coaching priorities. If coaching isn’t the right fit, Justin will point you towards more suitable support.',
  ],
];

export function TheProcessAtAGlanceSection() {
  return (
    <section
      className="sec pt0"
      id="process"
      aria-labelledby="how-it-works-theprocessataglance-title"
    >
      <div className="wrap">
        <div className="head">
          <h2 id="how-it-works-theprocessataglance-title">
            Your coaching journey starts with understanding you
          </h2>
        </div>
        <ol className="proc">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="num">0{i + 1}</span>
              <span className="rail"></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="proc-foot">
          <p>Programmes run for 6, 12 or 18 months.</p>
          <SiteButton href="/request-coaching" variant="primary">
            Request Coaching <Icon name="arrow" />
          </SiteButton>
        </div>
      </div>
    </section>
  );
}
