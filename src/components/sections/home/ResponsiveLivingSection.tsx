import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function ResponsiveLivingSection() {
  return (
    <section
      className="sec pt0"
      id="responsive-living"
      aria-labelledby="home-responsiveliving-title"
    >
      {' '}
      <div className="wrap">
        {' '}
        <div className="rl-card">
          {' '}
          <div>
            {' '}
            <SiteEyebrow>Responsive Living</SiteEyebrow>{' '}
            <h2 id="home-responsiveliving-title">Help your body adapt, regulate and recover.</h2>{' '}
            <p className="lede">
              Responsive Living explores how your body responds to everyday demands and how you can
              develop habits that support adaptation and recovery.
            </p>{' '}
            <p className="body">
              Your body responds continuously to nutrition, sleep, stress, travel and your
              environment. Responsive Living explores how these factors influence your ability to
              adapt and recover, helping you build habits that support steadier energy and clearer
              thinking.
            </p>{' '}
            <SiteButton href="/responsive-living" variant="primary">
              Explore Responsive Living <Icon name="arrow" />
            </SiteButton>{' '}
          </div>{' '}
          <div className="rl-book" aria-hidden="true">
            {' '}
            <div className="sun"></div>{' '}
            <div className="cover">
              <Image
                src="/images/responsive-living-book-cover.jpg"
                alt=""
                width={1004}
                height={1500}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
