import { Icon } from '@/components/ui/Icon';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function HeroSection() {
  return (
    <section className="phero b-hero" aria-labelledby="blog-hero-title">
      {' '}
      <div className="phero-in">
        {' '}
        <div className="phero-copy">
          {' '}
          <SiteEyebrow>Blog</SiteEyebrow> <h1 id="blog-hero-title">The Autonomic Coaching Blog</h1>{' '}
          <p className="sub">
            <span className="sub-lead">
              Science-led articles on energy, clarity and health autonomy.
            </span>{' '}
            Strong performance doesn’t always reveal what it takes to sustain it. Explore how
            biology, psychology and daily life interact to influence your energy, health and
            recovery.
          </p>{' '}
        </div>{' '}
        <div className="finder">
          {' '}
          <label className="search">
            <span className="sr">Search articles</span>
            <Icon name="i-magnifying-glass" className="pi" />
            <input type="search" id="q" placeholder="Search articles" autoComplete="off" />
            <button type="button" className="btn btn-primary btn-sm" id="qgo">
              Search
            </button>
          </label>{' '}
          <div className="chips" role="group" aria-label="Browse articles by topic">
            {' '}
            <button type="button" className="chip-f" data-f="all" aria-pressed="true">
              All
            </button>{' '}
            <button type="button" className="chip-f" data-f="exh" aria-pressed="false">
              Exhaustion
            </button>{' '}
            <button type="button" className="chip-f" data-f="slp" aria-pressed="false">
              Sleep
            </button>{' '}
            <button type="button" className="chip-f" data-f="hor" aria-pressed="false">
              Hormones
            </button>{' '}
            <button type="button" className="chip-f" data-f="lab" aria-pressed="false">
              Lab results
            </button>{' '}
            <button type="button" className="chip-f" data-f="gut" aria-pressed="false">
              Gut health
            </button>{' '}
            <button type="button" className="chip-f" data-f="ner" aria-pressed="false">
              Nervous system
            </button>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
