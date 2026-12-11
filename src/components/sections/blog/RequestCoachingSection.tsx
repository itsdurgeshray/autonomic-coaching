import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCoachingSection() {
  return (
    <section className="final dark" aria-labelledby="blog-requestcoaching-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="blog-requestcoaching-title">Request one-to-one coaching</h2>{' '}
        <p className="lede">
          Autonomic Coaching offers private, one-to-one health coaching that considers your biology,
          psychology and lifestyle. Complete a short assessment, then book a complimentary 30-minute
          discovery call with Justin to explore whether coaching is right for you.
        </p>{' '}
        <SiteButton href="/request-coaching" variant="pill">
          Request Coaching <Icon name="arrow" />
        </SiteButton>{' '}
      </div>{' '}
    </section>
  );
}
