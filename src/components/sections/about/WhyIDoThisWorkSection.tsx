import Image from 'next/image';

export function WhyIDoThisWorkSection() {
  return (
    <section className="sec" aria-labelledby="about-whyidothiswork-title">
      {' '}
      <div className="wrap why">
        {' '}
        <div className="media why-ph">
          <Image
            src="/images/justin-maguire-white-coat.png"
            alt="Justin Maguire"
            width={588}
            height={700}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>{' '}
        <div className="why-copy">
          {' '}
          <h2 id="about-whyidothiswork-title">Why Justin does this work</h2>{' '}
          <p className="statement">
            Justin wants health to be more proactive and personal. His aim is to give people the
            education, insight and support to better understand their health and participate in
            decisions with greater confidence.
          </p>
          <p className="body">
            Coaching reflects that philosophy: clients learn how to interpret their information in
            context and ask more informed questions about their care.
          </p>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
