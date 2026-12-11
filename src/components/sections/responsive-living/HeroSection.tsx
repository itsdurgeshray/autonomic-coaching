import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function HeroSection() {
  return (
    <section className="phero rl-hero" aria-labelledby="responsive-living-hero-title">
      {' '}
      <div className="phero-in">
        {' '}
        <div className="phero-copy">
          <p className="kicker">A book by Justin Maguire</p>{' '}
          <h1 id="responsive-living-hero-title">
            Understand why your energy and recovery no longer keep pace with your life
          </h1>{' '}
          <p className="sub">
            Responsive Living explores how your biology, psychology and daily life shape your
            response to stress, and what happens when that response remains activated for too long.
            The ideas are brought to life through one man’s story.
          </p>{' '}
          <div className="ctas">
            {' '}
            <SiteButton href="#buy" variant="primary">
              Buy the Book <Icon name="arrow" />
            </SiteButton>{' '}
          </div>{' '}
        </div>{' '}
        <div className="cover-stage">
          {' '}
          <div className="sun"></div> <div className="floor"></div>{' '}
          <div className="cover">
            <Image
              src="/images/responsive-living-book-cover.jpg"
              alt="Responsive Living by Justin Maguire, book cover"
              width={1004}
              height={1500}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
