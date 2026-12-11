import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function HeroSection() {
  return (
    <section className="phero c-hero" aria-labelledby="contact-hero-title">
      {' '}
      <div className="phero-in">
        {' '}
        <div className="phero-copy">
          {' '}
          <h1 id="contact-hero-title">Contact Autonomic Coaching</h1>{' '}
          <p className="sub">
            Whether you’re considering coaching or have a question for the team, we’re here to help.
            For coaching enquiries, begin with the application. For everything else, please get in
            touch directly.
          </p>{' '}
          <div className="ctas">
            <SiteButton href="/request-coaching" variant="primary">
              Request Coaching <Icon name="arrow" />
            </SiteButton>
          </div>{' '}
        </div>{' '}
        <div className="c-art">
          <div className="media">
            <Image
              src="/images/justin-maguire-white-coat.png"
              alt="Justin Maguire"
              width={588}
              height={700}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
