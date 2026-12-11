import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function PrecisionCoachingSection() {
  return (
    <section className="sec" id="precision" aria-labelledby="home-precisioncoaching-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="center precision-head">
          {' '}
          <SiteEyebrow>What makes us different</SiteEyebrow>{' '}
          <h2 id="home-precisioncoaching-title">
            Your health is individual. Your guidance should be too.
          </h2>{' '}
          <p className="lede">
            We look beyond general health guidelines to understand your biology, psychology and
            lifestyle, building recommendations around your needs and adapting them as your life
            changes.
          </p>{' '}
        </div>{' '}
        <div className="scan-layout">
          {' '}
          <div className="pillars l">
            {' '}
            <div className="pillar">
              {' '}
              <div className="pillar-top">
                <span className="ic">
                  <Icon name="i-test-tube" className="pi" />
                </span>
                <span className="num">01</span>
                <span className="wire"></span>
              </div>{' '}
              <h3>Science-led from day one</h3>{' '}
              <p>
                Blood work, genetics, endocrine markers and symptoms may be considered together,
                where relevant and available, to build a more complete picture of your health.
              </p>{' '}
            </div>{' '}
            <div className="pillar">
              {' '}
              <div className="pillar-top">
                <span className="ic">
                  <Icon name="i-heartbeat" className="pi" />
                </span>
                <span className="num">02</span>
                <span className="wire"></span>
              </div>{' '}
              <h3>Your nervous system is part of the picture</h3>{' '}
              <p>
                We consider stress, recovery and autonomic regulation alongside other biological,
                psychological and lifestyle factors that may influence your health.
              </p>{' '}
            </div>{' '}
          </div>{' '}
          <div className="scan" aria-hidden="true">
            {' '}
            <Image
              src="https://images.unsplash.com/photo-1719603785926-fa6c6e10fb90?w=1300&q=82&auto=format"
              alt=""
              width={1300}
              height={866}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />{' '}
            <div className="beam"></div>{' '}
          </div>{' '}
          <div className="pillars r">
            {' '}
            <div className="pillar">
              {' '}
              <div className="pillar-top">
                <span className="ic">
                  <Icon name="i-calendar-check" className="pi" />
                </span>
                <span className="num">03</span>
                <span className="wire"></span>
              </div>{' '}
              <h3>One-to-one coaching</h3>{' '}
              <p>
                Work directly with Justin through ongoing conversations, progress reviews and
                adjustments rather than receiving a static plan.
              </p>{' '}
            </div>{' '}
            <div className="pillar">
              {' '}
              <div className="pillar-top">
                <span className="ic">
                  <Icon name="i-arrows-clockwise" className="pi" />
                </span>
                <span className="num">04</span>
                <span className="wire"></span>
              </div>{' '}
              <h3>Guidance that evolves with your life</h3>{' '}
              <p>
                Travel, deadlines, training and changing demands influence your health. Your
                guidance adapts as your circumstances change.
              </p>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
        <div className="proof center">
          {' '}
          <span className="ic">
            <Icon name="i-seal-check" className="pi" />
          </span>{' '}
          <h3>Greater autonomy over your health</h3>{' '}
          <p>
            Understand how your body responds and why recommendations matter, so you can make
            informed health decisions, with licensed medical oversight for clinical matters.
          </p>{' '}
          <SiteButton href="/request-coaching" variant="primary">
            Request Coaching <Icon name="arrow" />
          </SiteButton>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
