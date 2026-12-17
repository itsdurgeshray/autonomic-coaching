import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export function ArticleHeroSection() {
  return (
    <section className="post-hero" aria-labelledby="blog-post-posthero-title">
      {' '}
      <header className="a-head">
        {' '}
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/blog">Blog</Link>
          <Icon name="arrow" />
          <span className="cat">Sleep</span>
        </nav>{' '}
        <h1 id="blog-post-posthero-title">Why do I still feel tired after a full night’s sleep?</h1>{' '}
        <p className="lede dek">
          If you’re exhausted, wired, and told your labs are normal, this is the space your body
          lost.
        </p>{' '}
        <div className="byline">
          {' '}
          <span className="who">
            <Image
              src="/images/justin-portrait-shirt.jpg"
              alt=""
              width={1400}
              height={1667}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
            <span>
              Justin Maguire<small>Nutritional scientist and health coach</small>
            </span>
          </span>{' '}
          <span className="m">
            <Icon name="i-calendar-blank" className="pi" />
            Published 12 October 2026
          </span>{' '}
          <span className="m">
            <Icon name="i-clock" className="pi" />6 min read
          </span>{' '}
        </div>{' '}
      </header>{' '}
      <div className="a-cover">
        <div className="ph">
          <Image
            src="/images/client-lake-wide.jpg"
            alt="A founder in a charcoal jumper on a lakeside terrace, looking out across the water"
            width={1344}
            height={600}
            sizes="(min-width: 1440px) 1440px, 100vw"
          />
        </div>
      </div>{' '}
    </section>
  );
}
