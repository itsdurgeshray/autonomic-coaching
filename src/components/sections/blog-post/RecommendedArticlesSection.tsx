import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { SiteTextLink } from '@/components/ui/SiteTextLink';

export function RecommendedArticlesSection() {
  return (
    <section className="sec" aria-labelledby="blog-post-sec-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="head recs-head">
          {' '}
          <h2 id="blog-post-sec-title">Recommended articles</h2>{' '}
          <SiteTextLink href="/blog">
            All articles <Icon name="arrow" />
          </SiteTextLink>{' '}
        </div>{' '}
        <div className="recs">
          {' '}
          <Link href="/blog/why-do-i-still-feel-tired" className="card-a">
            {' '}
            <div className="ph">
              <Image
                src="/images/client-espresso.jpg"
                alt=""
                width={1056}
                height={660}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>{' '}
            <div className="in">
              <span className="label">Exhaustion</span>
              <h3>Energy that crashes mid-afternoon</h3>
              <span className="go">
                Read article <Icon name="arrow" />
              </span>
            </div>{' '}
          </Link>{' '}
          <Link href="/blog/why-do-i-still-feel-tired" className="card-a">
            {' '}
            <div className="ph">
              <Image
                src="/images/client-jet.jpg"
                alt=""
                width={1056}
                height={660}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>{' '}
            <div className="in">
              <span className="label">Lab results</span>
              <h3>What lab work can and can’t tell you</h3>
              <span className="go">
                Read article <Icon name="arrow" />
              </span>
            </div>{' '}
          </Link>{' '}
          <Link href="/blog/why-do-i-still-feel-tired" className="card-a">
            {' '}
            <div className="ph">
              <Image
                src="/images/client-coast.jpg"
                alt=""
                width={1056}
                height={660}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>{' '}
            <div className="in">
              <span className="label">Nervous system</span>
              <h3>Static physiology: the alarm goes off, and nothing moves</h3>
              <span className="go">
                Read article <Icon name="arrow" />
              </span>
            </div>{' '}
          </Link>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
