import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCoachingWithMeSection() {
  return (
    <section className="final dark req" aria-labelledby="about-requestcoachingwithme-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="req-top">
          {' '}
          <div>
            {' '}
            <h2 id="about-requestcoachingwithme-title">Request coaching with Justin</h2>{' '}
            <p className="lede">
              Coaching is by application. Complete a two-minute assessment and book a complimentary
              30-minute discovery call with Justin to explore whether coaching is right for you.
            </p>{' '}
            <SiteButton href="/request-coaching" variant="pill">
              Request Coaching <Icon name="arrow" />
            </SiteButton>{' '}
          </div>{' '}
        </div>{' '}
        <div className="alts">
          {' '}
          <div className="alt bk">
            {' '}
            <p>
              Not ready yet? Justin’s book, Responsive Living, sets out the thinking behind his
              work.
            </p>{' '}
            <Link href="/responsive-living#chapter">
              Read the first chapter of Responsive Living free <Icon name="arrow" />
            </Link>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
