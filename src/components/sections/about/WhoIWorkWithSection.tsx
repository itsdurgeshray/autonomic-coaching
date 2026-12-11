import { Icon } from '@/components/ui/Icon';

export function WhoIWorkWithSection() {
  return (
    <section className="sec pt0" aria-labelledby="about-whoiworkwith-title">
      {' '}
      <div className="wrap">
        <div className="panel who">
          {' '}
          <h2 id="about-whoiworkwith-title">Who he works with</h2>{' '}
          <div>
            {' '}
            <p className="lead">
              Justin works one-to-one with self-made <span className="chip dot">entrepreneurs</span>
              , <span className="chip dot">founders</span>,{' '}
              <span className="chip dot">executives</span> and high-net-worth individuals who have
              built something significant and want to better understand how the demands of their
              work and lifestyle may be affecting their health, and how to support their ability to
              enjoy what they’ve built.
            </p>
            <p className="body">
              Coaching is a 6-, 12- or 18-month commitment that requires time, attention and
              financial investment. It is best suited to people ready to engage consistently in the
              process.
            </p>{' '}
            <p className="priv">
              <Icon name="i-lock-simple" className="pi" />
              Every coaching request is handled discreetly.
            </p>{' '}
          </div>{' '}
        </div>
      </div>{' '}
    </section>
  );
}
