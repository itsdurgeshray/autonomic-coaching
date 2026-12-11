import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function FinalCTASection() {
  return (
    <section className="final dark" aria-labelledby="responsive-living-finalcta-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="responsive-living-finalcta-title">
          Understand your body through the book. Apply that knowledge through coaching
        </h2>{' '}
        <p className="lede">
          Autonomic Coaching offers private, science-led, one-to-one coaching built around your
          biology, psychology and lifestyle. Justin considers your test results and daily tracking
          alongside your circumstances, adapting your guidance as your needs change. The aim is to
          help you better understand your health and take an active role in informed decisions, with
          licensed medical oversight for clinical matters.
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
      </div>{' '}
    </section>
  );
}
