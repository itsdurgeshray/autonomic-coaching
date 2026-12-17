import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

/* A fixed waveform: tall in the middle, quiet at the ends */
const BARS = Array.from({ length: 56 }, (_, i) => {
  const t = i / 55;
  const env = Math.sin(Math.PI * t);
  return Math.round(
    12 + 76 * env * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))),
  );
});

export function HeroSection() {
  return (
    <section className="phero p-hero" aria-labelledby="podcasts-hero-title">
      <div className="phero-in">
        <div className="phero-copy">
          <SiteEyebrow>Podcasts with Justin Maguire</SiteEyebrow>
          <h1 id="podcasts-hero-title">Good health advice can still be wrong for you</h1>
          <p className="sub">
            Hear Justin talk about food, supplements, and body composition, and why two people with
            the same symptoms can need different plans.
          </p>
          <div className="ctas">
            <SiteButton href="/request-coaching" variant="primary">
              Request Coaching <Icon name="arrow" />
            </SiteButton>
            <SiteButton href="#episodes" variant="light">
              See all episodes
            </SiteButton>
          </div>
        </div>
        <div className="p-art">
          <div className="wave" aria-hidden="true">
            {BARS.map((h, i) => (
              <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 9) * -0.31}s` }} />
            ))}
          </div>
          <Image
            src="/images/justin-black-tee.png"
            alt="Justin Maguire, smiling, in a black T-shirt"
            width={1060}
            height={1251}
            sizes="(min-width: 1024px) 40vw, 90vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
