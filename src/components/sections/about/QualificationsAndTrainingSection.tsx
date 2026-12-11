import { QualificationTimeline } from '@/components/patterns/QualificationTimeline';
import { qualifications } from '@/content/about';

export function QualificationsAndTrainingSection() {
  return (
    <section className="sec pt0" aria-labelledby="about-qualificationsandtraining-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="head shead-row">
          {' '}
          <h2 id="about-qualificationsandtraining-title">Qualifications & Training</h2>{' '}
          <p className="lede">
            Justin’s approach draws on formal training and continued study. He critically evaluates
            emerging research and aims to translate relevant findings into clear, practical guidance
            for clients.
          </p>{' '}
        </div>{' '}
        <QualificationTimeline items={qualifications} />{' '}
      </div>{' '}
    </section>
  );
}
