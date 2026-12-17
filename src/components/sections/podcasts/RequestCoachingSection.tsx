import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCoachingSection() {
  return (
    <section className="final dark" aria-labelledby="podcasts-request-title">
      <div className="wrap">
        <h2 id="podcasts-request-title">A podcast can’t tell what your body needs</h2>
        <p className="lede">
          Get one-to-one guidance that considers your body, mind and life, with a plan that evolves
          as your needs change.
        </p>
        <SiteButton href="/request-coaching" variant="pill">
          Request Coaching <Icon name="arrow" />
        </SiteButton>
      </div>
    </section>
  );
}
