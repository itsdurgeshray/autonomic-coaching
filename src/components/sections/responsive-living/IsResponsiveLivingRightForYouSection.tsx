import { Icon } from '@/components/ui/Icon';

export function IsResponsiveLivingRightForYouSection() {
  return (
    <section
      className="sec pt0"
      aria-labelledby="responsive-living-isresponsivelivingrightforyou-title"
    >
      {' '}
      <div className="wrap">
        {' '}
        <div className="head c">
          {' '}
          <h2 id="responsive-living-isresponsivelivingrightforyou-title">
            For anyone who wants to understand their health beyond generic advice
          </h2>{' '}
        </div>{' '}
        <div className="cmp">
          {' '}
          <div className="cmp-col">
            {' '}
            <h3>This book is for you if</h3>{' '}
            <ul className="ticks">
              {' '}
              <li>
                <span className="tk">
                  <Icon name="check" />
                </span>
                You’re exhausted, and you’re still looking for answers.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="check" />
                </span>
                You’ve tried different approaches without lasting results.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="check" />
                </span>
                You want to understand your biology rather than simply follow instructions.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="check" />
                </span>
                You learn better through stories than textbooks.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="check" />
                </span>
                Your energy and recovery no longer keep pace with the demands of your life.
              </li>
            </ul>{' '}
          </div>{' '}
          <div className="cmp-col">
            {' '}
            <h3>This book isn’t for you if</h3>{' '}
            <ul className="ticks no">
              {' '}
              <li>
                <span className="tk">
                  <Icon name="x" />
                </span>
                You want a supplement list or a quick fix.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="x" />
                </span>
                You want individualised medical advice or treatment recommendations.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="x" />
                </span>
                You want a diagnosis or a replacement for medical care.
              </li>{' '}
              <li>
                <span className="tk">
                  <Icon name="x" />
                </span>
                You want a one-size-fits-all plan.
              </li>{' '}
            </ul>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
