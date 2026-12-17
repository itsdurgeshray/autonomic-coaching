import { Icon, type IconProps } from '@/components/ui/Icon';

const AREAS: { icon: IconProps['name']; title: string; body: string }[] = [
  {
    icon: 'i-bowl-food',
    title: 'Nutrition and nutraceutical guidance',
    body: 'Nutritional support and recommendations tailored to your individual needs.',
  },
  {
    icon: 'i-wave-sine',
    title: 'Stress regulation',
    body: 'Practical ways to manage stress and support recovery.',
  },
  {
    icon: 'i-moon-stars',
    title: 'Sleep and daily rhythms',
    body: 'Building more consistent routines around sleep, meals, movement and light.',
  },
  {
    icon: 'i-brain',
    title: 'Emotional skills',
    body: 'Understanding and managing emotional responses during periods of pressure.',
  },
  {
    icon: 'i-list-checks',
    title: 'Behavioural skills',
    body: 'Developing habits and strategies that help you put changes into practice and sustain them.',
  },
];

/** What a plan can draw on: the coaching side as a list, the physician's side as the dark panel beside it */
export function WhatYourPlanCanIncludeSection() {
  return (
    <section className="sec plan" aria-labelledby="how-it-works-plan-title">
      <div className="wrap">
        <div className="split-head">
          <h2 id="how-it-works-plan-title">Your plan brings together the support you need</h2>
          <p className="lede">
            Your plan is shaped around your health, your circumstances and how you respond as
            coaching progresses. Depending on your needs, it may draw on several areas.
          </p>
        </div>
        <div className="plan-grid">
          <ul role="list" className="plan-areas">
            {AREAS.map((a) => (
              <li key={a.title}>
                <span className="month-ic">
                  <Icon name={a.icon} className="pi" />
                </span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ul>
          <div className="plan-med">
            <span className="month-ic">
              <Icon name="i-stethoscope" className="pi" />
            </span>
            <p className="plan-med-lead">
              Where clinically appropriate, our collaborating physician may also prescribe
              medication or other medical interventions, which may include compounded treatments or
              peptides.
            </p>
            <p className="plan-med-note">
              <Icon name="i-seal-check" className="pi" />
              <span>
                Any prescribed products are sourced for human use through regulated, quality-assured
                supply chains. Research-grade products are never used.
              </span>
            </p>
          </div>
        </div>
        <p className="plan-close">
          Your coaching turns the plan into everyday practice. Our physician oversees the medical
          side, including all clinical assessments and treatment decisions.
        </p>
      </div>
    </section>
  );
}
