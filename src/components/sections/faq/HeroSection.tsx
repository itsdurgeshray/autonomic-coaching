import { Icon } from '@/components/ui/Icon';

export function HeroSection() {
  return (
    <section className="h-hero" aria-labelledby="faq-hero-title">
      {' '}
      <div className="h-in">
        {' '}
        <h1 id="faq-hero-title">Understanding Autonomic Coaching</h1>{' '}
        <p className="sub">Who coaching is for, how it works and what the commitment involves.</p>{' '}
        <p className="intro">
          Choosing a health coach is an important decision. It’s natural to have questions before
          you reach out. These answers explain who coaching is for, how the process works, what the
          programme involves and how we protect your information. If you can’t find the answer
          you’re looking for, email{' '}
          <a href="mailto:justin@autonomiccoaching.com">justin@autonomiccoaching.com</a>. We’ll be
          glad to help.
        </p>{' '}
        <label className="search">
          <span className="sr">Search questions</span>
          <Icon name="i-magnifying-glass" className="pi" />
          <input type="search" id="q" placeholder="Search questions" autoComplete="off" />
        </label>{' '}
      </div>{' '}
    </section>
  );
}
