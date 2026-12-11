import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function FinalCallToActionSection() {
  return (
    <section className="final dark" id="start" aria-labelledby="home-finalcalltoaction-title">
      {' '}
      <div className="dots"></div>{' '}
      <div className="wrap">
        {' '}
        <h2 id="home-finalcalltoaction-title">Make your health as individual as you are</h2>{' '}
        <p className="lede">
          Get one-to-one guidance that considers your biology, psychology and lifestyle: a health
          plan that evolves as your needs change.
        </p>{' '}
        <div>
          <SiteButton href="/request-coaching" variant="pill">
            Request Coaching <Icon name="arrow" />
          </SiteButton>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
