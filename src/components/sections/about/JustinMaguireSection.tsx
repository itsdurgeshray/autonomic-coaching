import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function JustinMaguireSection() {
  return (
    <section className="ab-hero" aria-labelledby="about-justinmaguire-title">
      <div className="hero-dots" aria-hidden="true"></div>{' '}
      <div className="ab-stage">
        {' '}
        <div className="ab-copy">
          {' '}
          <Icon name="if-quotes" className="qm" />{' '}
          <blockquote className="ab-quote">
            “I don’t want someone to become dependent on another person to make every decision about
            their health. I want them to have the knowledge and confidence to take part in those
            decisions.”
          </blockquote>{' '}
          <div className="ab-sign">
            <div>
              <h1 id="about-justinmaguire-title">Justin Maguire</h1>
              <p>Founder and Scientist, Autonomic Coaching</p>
            </div>
          </div>{' '}
          <p className="ab-intro">
            Justin works one-to-one with self-made founders and executives, considering their
            biology, psychology and lifestyle to understand the factors influencing their energy,
            health and recovery. Progress is reviewed against each client’s own baseline.
          </p>{' '}
          <SiteButton href="/request-coaching" variant="primary">
            Request Coaching <Icon name="arrow" />
          </SiteButton>{' '}
        </div>{' '}
        <div className="ab-person">
          <Image
            src="/images/justin-lab-coat-cutout.png"
            alt="Justin Maguire in a white lab coat over navy scrubs"
            width={651}
            height={1081}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>{' '}
      </div>{' '}
      <ul className="creds" aria-label="Qualifications">
        {' '}
        <li>BSc (Hons) Nutritional Science</li>{' '}
        <li>Postgraduate Diploma, Functional Blood Chemistry Analysis</li>{' '}
        <li>MSc in Neuroscience and Psychology of Mental Health (in progress)</li>{' '}
        <li>Author of Responsive Living</li>{' '}
      </ul>{' '}
    </section>
  );
}
