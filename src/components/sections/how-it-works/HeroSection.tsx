import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function HeroSection() {
  return (
    <section className="phero how-hero" aria-labelledby="how-it-works-hero-title">
      {' '}
      <div className="phero-in">
        {' '}
        <div className="phero-copy">
          {' '}
          <h1 id="how-it-works-hero-title">
            Your health deserves an approach built around you
          </h1>{' '}
          <p className="sub">
            Autonomic Coaching is a private, science-led programme with Justin Maguire, built around
            your biology, psychology and lifestyle. Across a 6-, 12- or 18-month programme, you’ll
            receive individualised guidance, ongoing reviews and licensed medical oversight, with
            progress measured against your own baseline.
          </p>{' '}
          <div className="ctas">
            {' '}
            <SiteButton href="/request-coaching" variant="primary">
              Request Coaching <Icon name="arrow" />
            </SiteButton>{' '}
          </div>{' '}
        </div>{' '}
        <div className="scene" aria-hidden="true">
          {' '}
          <div className="ui ui-week">
            {' '}
            <div className="ui-h">
              Weekly coaching<small>Online, worldwide</small>
            </div>{' '}
            <div className="sess">
              <Image
                src="/images/justin-maguire-arms-crossed.png"
                alt=""
                width={1100}
                height={1439}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
              <div>
                <strong>Justin Maguire</strong>
              </div>
              <span className="cam">
                <Icon name="i-video-camera" className="pi" />
              </span>
            </div>{' '}
            <div className="wk">
              <span>M</span>
              <span className="on">T</span>
              <span>W</span>
              <span>T</span>
              <span>F</span>
              <span>S</span>
              <span>S</span>
            </div>{' '}
          </div>{' '}
          <div className="ui ui-log">
            {' '}
            <div className="ui-h">Seven markers</div>{' '}
            <div className="logrow">
              Sleep and recovery<b style={{ '--v': '72%' } as React.CSSProperties}></b>
            </div>{' '}
            <div className="logrow">
              Energy<b style={{ '--v': '58%' } as React.CSSProperties}></b>
            </div>{' '}
            <div className="logrow">
              Calm<b style={{ '--v': '66%' } as React.CSSProperties}></b>
            </div>{' '}
          </div>{' '}
          <div className="ui ui-tag">
            <Icon name="i-arrows-clockwise" className="pi" />
            Your personalised plan
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
