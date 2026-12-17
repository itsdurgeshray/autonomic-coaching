import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';
import { SiteTextLink } from '@/components/ui/SiteTextLink';

export function MeetJustinSection() {
  return (
    <section className="sec" id="justin" aria-labelledby="home-meetjustin-title">
      {' '}
      <div className="wrap justin">
        {' '}
        <article className="pcard">
          {' '}
          <div className="ph">
            <Image
              src="/images/justin-lab-coat.jpg"
              alt="Justin Maguire in a white lab coat over navy scrubs"
              width={780}
              height={928}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>{' '}
          <div className="cap">
            {' '}
            <button className="play" aria-label="Play Justin\u2019s intro video" type="button">
              <Icon name="play" />
            </button>{' '}
          </div>{' '}
        </article>{' '}
        <div className="justin-copy">
          {' '}
          <SiteEyebrow>Meet Justin</SiteEyebrow>{' '}
          <h2 id="home-meetjustin-title">
            Meet <span>Justin Maguire</span>, who makes health science personal
          </h2>{' '}
          <p className="lede">
            Justin brings together your blood chemistry, biometrics, psychology and lifestyle to
            understand your health in context and guide meaningful changes.
          </p>{' '}
          <p className="body">
            For over a decade, Justin has supported founders and executives seeking more sustainable
            energy, clearer thinking and greater resilience, often after struggling to find answers
            through conventional approaches. His approach combines detailed testing, scientific
            reasoning and ongoing one-to-one support, with recommendations that evolve alongside
            your needs and circumstances.
          </p>{' '}
          <div>
            <SiteTextLink href="/about">
              Read Justin’s story <Icon name="arrow" />
            </SiteTextLink>
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
