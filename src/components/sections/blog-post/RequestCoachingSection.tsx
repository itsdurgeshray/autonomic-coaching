import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCoachingSection() {
  return (
    <section className="final dark" aria-labelledby="blog-post-final-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="blog-post-final-title">Request one-to-one coaching</h2>{' '}
        <p className="lede">
          Coaching is private and by application. Each application is reviewed before a call is
          booked.
        </p>{' '}
        <SiteButton href="/request-coaching" variant="pill">
          Request Coaching <Icon name="arrow" />
        </SiteButton>{' '}
      </div>{' '}
    </section>
  );
}
