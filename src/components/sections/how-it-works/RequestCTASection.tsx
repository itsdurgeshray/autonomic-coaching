import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function RequestCTASection() {
  return (
    <section className="final dark" aria-labelledby="how-it-works-requestcta-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="how-it-works-requestcta-title">Start with a conversation about your health</h2>{' '}
        <p className="lede">
          Autonomic Coaching is private and available by application. Complete a short assessment
          and book a complimentary 30-minute discovery call with Justin to explore whether the
          programme is right for you.
        </p>{' '}
        <SiteButton href="/request-coaching" variant="pill">
          Request Coaching <Icon name="arrow" />
        </SiteButton>{' '}
      </div>{' '}
    </section>
  );
}
