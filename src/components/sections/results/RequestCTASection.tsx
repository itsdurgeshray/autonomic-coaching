import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCTASection() {
  return (
    <section className="final dark" aria-labelledby="results-requestcta-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="results-requestcta-title">Request one-to-one coaching</h2>{' '}
        <p className="lede">
          Autonomic Coaching is a private, application-based service. Complete a short assessment,
          then book a complimentary 30-minute discovery call with Justin to explore whether
          one-to-one coaching is right for you.
        </p>{' '}
        <div className="ctas">
          {' '}
          <SiteButton href="/how-it-works" variant="ghost">
            See how coaching works <Icon name="arrow" />
          </SiteButton>{' '}
          <SiteButton href="/request-coaching" variant="pill">
            Request Coaching <Icon name="arrow" />
          </SiteButton>{' '}
        </div>{' '}
        <p className="fine-print">
          Disclaimer: Testimonials reflect individual experiences, are published with permission and
          do not guarantee similar results.
        </p>
      </div>{' '}
    </section>
  );
}
