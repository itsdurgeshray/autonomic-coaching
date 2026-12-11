import { Icon } from '@/components/ui/Icon';

export function WhoCoachingIsForSection() {
  return (
    <section className="sec pt0" aria-labelledby="how-it-works-whocoachingisfor-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="head c">
          <h2 id="how-it-works-whocoachingisfor-title">
            Coaching is for people ready to take an active role in their health
          </h2>
        </div>{' '}
        <div className="suit">
          {' '}
          <div className="suit-row">
            {' '}
            <span></span> <span className="suit-h y">Coaching suits you if</span>{' '}
            <span className="suit-h">Coaching doesn’t suit you if</span>{' '}
          </div>{' '}
          <div className="suit-row">
            {' '}
            <span className="k">What you want</span>{' '}
            <span className="y">
              <span className="tk">
                <Icon name="check" />
              </span>
              You want to understand how your body, mind and life influence how you feel.
            </span>{' '}
            <span className="n">
              <span className="tk">
                <Icon name="x" />
              </span>
              You only want a diagnosis or prescription, without the coaching.
            </span>{' '}
          </div>{' '}
          <div className="suit-row">
            {' '}
            <span className="k">How you want support</span>{' '}
            <span className="y">
              <span className="tk">
                <Icon name="check" />
              </span>
              You value regular, one-to-one support over several months.
            </span>{' '}
            <span className="n">
              <span className="tk">
                <Icon name="x" />
              </span>
              You want a quick fix or a one-off review.
            </span>{' '}
          </div>{' '}
          <div className="suit-row">
            {' '}
            <span className="k">Who decides</span>{' '}
            <span className="y">
              <span className="tk">
                <Icon name="check" />
              </span>
              You want to make informed decisions with guidance informed by your health data and
              clinical context.
            </span>{' '}
            <span className="n">
              <span className="tk">
                <Icon name="x" />
              </span>
              You prefer to follow a fixed set of instructions.
            </span>{' '}
          </div>{' '}
          <div className="suit-row">
            {' '}
            <span className="k">Your situation</span>{' '}
            <span className="y">
              <span className="tk">
                <Icon name="check" />
              </span>
              You’re experiencing health concerns and want your sleep, stress, nutrition, test
              results and the demands of your work and travel considered together.
            </span>{' '}
            <span className="n">
              <span className="tk">
                <Icon name="x" />
              </span>
              You need urgent medical attention.
            </span>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
