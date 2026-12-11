import { GapComparator } from '@/components/patterns/enhance/GapComparator';

export function WhatIsResponsiveLivingSection() {
  return (
    <section
      className="sec pt0"
      id="what"
      aria-labelledby="responsive-living-whatisresponsiveliving-title"
    >
      {' '}
      <div className="wrap">
        {' '}
        <div className="what">
          {' '}
          <h2 id="responsive-living-whatisresponsiveliving-title">
            What is Responsive Living?
          </h2>{' '}
          <div>
            {' '}
            <p className="body">
              Responsive Living is the practice of understanding your biology, psychology and daily
              life together, and adapting as each changes. It explores how your body responds to
              internal and external demands, and how prolonged stress may influence those responses.
              The aim is to build greater awareness and support your capacity to adapt and recover,
              rather than remain caught in patterns of prolonged stress.
            </p>{' '}
            <p className="body">
              For much of human history, many acute threats required physical action. Today, stress
              can also arise from ongoing psychological and social demands: deadlines, financial
              pressure and constant connectivity. The stress response may be activated without the
              physical activity that once accompanied many immediate threats. Justin Maguire calls
              this “static physiology,” a concept explored in the book to describe prolonged
              activation without adequate recovery. The book examines how sustained stress may
              influence energy, inflammatory processes and recovery over time.
            </p>{' '}
          </div>{' '}
        </div>{' '}
        <GapComparator>
          <div className="gapviz" id="gapviz" data-state="rl">
            {' '}
            <div className="gv-top">
              {' '}
              <div className="seg" role="group" aria-label="Compare">
                {' '}
                <button type="button" data-set="stress" aria-pressed="false">
                  Under constant stress
                </button>{' '}
                <button type="button" data-set="rl" aria-pressed="true">
                  Responsive Living
                </button>{' '}
              </div>{' '}
              <div className="gv-cap" aria-live="polite">
                {' '}
                <p data-for="stress">
                  Under constant stress, that gap closes, and the body stays on alert.
                </p>{' '}
                <p data-for="rl">Responsive Living widens it again.</p>{' '}
              </div>{' '}
            </div>{' '}
            <div className="gv">
              {' '}
              <div className="gv-col l">
                {' '}
                <span className="lbl">What happens to you</span>{' '}
                <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
                  <path className="base" d="M0 40 H200" />
                  <path
                    className="wave"
                    d="M0 40 L70 40 L82 8 L96 72 L110 20 L122 58 L134 40 L200 40"
                  />
                </svg>{' '}
              </div>{' '}
              <div className="gv-space">
                <span className="span"></span>
                <span className="tag">Space</span>
              </div>{' '}
              <div className="gv-col r">
                {' '}
                <span className="lbl">How your body responds</span>{' '}
                <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="gvCalm" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#4fd1a0" stopOpacity=".35" />
                      <stop offset="1" stopColor="#4fd1a0" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="gvAlert" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#fb923c" stopOpacity=".35" />
                      <stop offset="1" stopColor="#fb923c" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="base" d="M0 40 H200" />
                  <path
                    className="area"
                    d="M0 40 C 30 40, 44 26, 66 26 S 104 54, 130 54 S 170 40, 200 40 L200 80 L0 80 Z"
                  />
                  <path
                    className="wave"
                    d="M0 40 C 30 40, 44 26, 66 26 S 104 54, 130 54 S 170 40, 200 40"
                  />
                </svg>{' '}
                <span className="live"></span>{' '}
              </div>{' '}
            </div>{' '}
          </div>
        </GapComparator>{' '}
      </div>{' '}
    </section>
  );
}
