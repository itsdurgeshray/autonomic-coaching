import { Icon } from '@/components/ui/Icon';
import { CoachingSteps } from '@/components/patterns/enhance/CoachingSteps';
import { SiteButton } from '@/components/ui/SiteButton';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function HowCoachingWorksSection() {
  return (
    <section className="sec" id="how" aria-labelledby="home-howcoachingworks-title">
      {' '}
      <CoachingSteps>
        <div className="wrap">
          {' '}
          <div className="how-head">
            {' '}
            <SiteEyebrow>How coaching works</SiteEyebrow>{' '}
            <h2 id="home-howcoachingworks-title">
              Your health journey starts with understanding you.
            </h2>{' '}
          </div>{' '}
          <div className="how">
            {' '}
            <div className="how-left">
              {' '}
              <div className="steps paused" id="steps">
                <button className="step active" data-i="0" type="button">
                  <span className="step-dot">
                    <svg className="ring" viewBox="0 0 58 58" aria-hidden="true">
                      <circle className="trk" cx="29" cy="29" r="27" />
                      <circle className="prg" cx="29" cy="29" r="27" />
                    </svg>
                    01
                  </span>
                  <span>
                    <span className="step-title">Start with a short assessment</span>
                    <span className="step-more">
                      <span>
                        <span className="step-desc">
                          Answer seven questions in about two minutes. You don’t need any test
                          results.
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
                <button className="step" data-i="1" type="button">
                  <span className="step-dot">
                    <svg className="ring" viewBox="0 0 58 58" aria-hidden="true">
                      <circle className="trk" cx="29" cy="29" r="27" />
                      <circle className="prg" cx="29" cy="29" r="27" />
                    </svg>
                    02
                  </span>
                  <span>
                    <span className="step-title">Share your details</span>
                    <span className="step-more">
                      <span>
                        <span className="step-desc">
                          Provide your contact details and the necessary consent for the Autonomic
                          Coaching team to contact you about your application.
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
                <button className="step" data-i="2" type="button">
                  <span className="step-dot">
                    <svg className="ring" viewBox="0 0 58 58" aria-hidden="true">
                      <circle className="trk" cx="29" cy="29" r="27" />
                      <circle className="prg" cx="29" cy="29" r="27" />
                    </svg>
                    03
                  </span>
                  <span>
                    <span className="step-title">Understand the programme before committing</span>
                    <span className="step-more">
                      <span>
                        <span className="step-desc">
                          We’ll explain how coaching works, what each programme includes and its
                          fees, so you can decide whether the timing and commitment are right for
                          you.
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
                <button className="step" data-i="3" type="button">
                  <span className="step-dot">
                    <svg className="ring" viewBox="0 0 58 58" aria-hidden="true">
                      <circle className="trk" cx="29" cy="29" r="27" />
                      <circle className="prg" cx="29" cy="29" r="27" />
                    </svg>
                    04
                  </span>
                  <span>
                    <span className="step-title">Book your discovery call with Justin</span>
                    <span className="step-more">
                      <span>
                        <span className="step-desc">
                          Log in to your client area and book a free 30-minute video call with
                          Justin, available on Tuesdays. You can complete an optional health
                          assessment beforehand to provide additional context.
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
                <button className="step" data-i="4" type="button">
                  <span className="step-dot">
                    <svg className="ring" viewBox="0 0 58 58" aria-hidden="true">
                      <circle className="trk" cx="29" cy="29" r="27" />
                      <circle className="prg" cx="29" cy="29" r="27" />
                    </svg>
                    05
                  </span>
                  <span>
                    <span className="step-title">Begin your coaching journey</span>
                    <span className="step-more">
                      <span>
                        <span className="step-desc">
                          If it’s a good fit, you’ll receive a contract and itemised quotation to
                          review before committing. Once onboarding is complete, a baseline review
                          establishes your initial coaching priorities. If coaching isn’t the right
                          fit, Justin will point you towards more suitable support.
                        </span>
                      </span>
                    </span>
                  </span>
                </button>{' '}
              </div>{' '}
              <div>
                <SiteButton href="/request-coaching" variant="primary">
                  Request Coaching <Icon name="arrow" />
                </SiteButton>
              </div>{' '}
            </div>{' '}
            <div className="stage" id="stage" aria-hidden="true">
              {' '}
              <div className="scene on">
                <div className="ui">
                  <div className="ui-head">
                    <span className="ic sm soft">
                      <Icon name="i-list-checks" className="pi" />
                    </span>
                    <span className="t">Short assessment · 7 questions</span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-moon-stars" className="pi" />
                    </span>
                    <span>
                      <span className="n">Sleep and recovery</span>
                      <span className="sk" style={{ '--w': '62%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '.4s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-lightning" className="pi" />
                    </span>
                    <span>
                      <span className="n">Energy and daily capacity</span>
                      <span className="sk" style={{ '--w': '54%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '.8s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-wind" className="pi" />
                    </span>
                    <span>
                      <span className="n">Calm and stress recovery</span>
                      <span className="sk" style={{ '--w': '70%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '1.2s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-clock" className="pi" />
                    </span>
                    <span>
                      <span className="n">About two minutes</span>
                      <span className="sk" style={{ '--w': '40%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '1.6s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                </div>
              </div>
              <div className="scene">
                <div className="ui">
                  <div className="ui-head">
                    <span className="ic sm soft">
                      <Icon name="i-note-pencil" className="pi" />
                    </span>
                    <span className="t">Share your details</span>
                  </div>
                  <div className="field">
                    <span className="flabel">Name</span>
                    <div className="box">
                      <span
                        className="sk"
                        style={{ '--w': '58%', '--dl': '.25s' } as React.CSSProperties}
                      ></span>
                    </div>
                  </div>
                  <div className="field">
                    <span className="flabel">Email</span>
                    <div className="box">
                      <span
                        className="sk"
                        style={{ '--w': '72%', '--dl': '.7s' } as React.CSSProperties}
                      ></span>
                    </div>
                  </div>
                  <div className="field">
                    <span className="flabel">Consent to contact</span>
                    <div className="box">
                      <span
                        className="sk"
                        style={{ '--w': '44%', '--dl': '1.1s' } as React.CSSProperties}
                      ></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="scene">
                <div className="ui">
                  <div className="ui-head">
                    <span className="ic sm soft">
                      <Icon name="i-clipboard-text" className="pi" />
                    </span>
                    <span className="t">Your programme</span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-calendar-check" className="pi" />
                    </span>
                    <span>
                      <span className="n">Weekly lifestyle coaching</span>
                      <span className="sk" style={{ '--w': '66%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '.4s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-brain" className="pi" />
                    </span>
                    <span>
                      <span className="n">Fortnightly biopsychosocial reviews</span>
                      <span className="sk" style={{ '--w': '58%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '.8s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-stethoscope" className="pi" />
                    </span>
                    <span>
                      <span className="n">Quarterly medical review</span>
                      <span className="sk" style={{ '--w': '48%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '1.2s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                  <div className="plan-row">
                    <span className="ic sm soft">
                      <Icon name="i-whatsapp-logo" className="pi" />
                    </span>
                    <span>
                      <span className="n">Weekday WhatsApp support</span>
                      <span className="sk" style={{ '--w': '52%' } as React.CSSProperties}></span>
                    </span>
                    <span className="tick" style={{ '--dl': '1.6s' } as React.CSSProperties}>
                      <Icon name="check" />
                    </span>
                  </div>
                </div>
              </div>
              <div className="scene">
                <div className="ui">
                  <div className="ui-head">
                    <span className="ic sm soft">
                      <Icon name="i-video-camera" className="pi" />
                    </span>
                    <span className="t">Discovery call · 30 minutes</span>
                  </div>
                  <div className="slots-mini">
                    {['09:00', '10:30', '11:00', '14:00', '15:30', '16:00'].map((t, i) => (
                      <span key={t} className={i === 2 ? 'on' : undefined}>
                        Tue {t}
                      </span>
                    ))}
                  </div>
                  <span className="btn btn-primary">
                    Book your call <Icon name="arrow" />
                  </span>
                </div>
              </div>
              <div className="scene">
                {' '}
                <div className="ui">
                  {' '}
                  <div className="ui-head">
                    <span className="ic sm soft">
                      <Icon name="i-chart-line-up" className="pi" />
                    </span>
                    <span className="t">Your coaching journey</span>
                  </div>{' '}
                  <div className="chart">
                    {' '}
                    <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                      {' '}
                      <defs>
                        <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#6236a0" stopOpacity=".18" />
                          <stop offset="1" stopColor="#6236a0" stopOpacity="0" />
                        </linearGradient>
                      </defs>{' '}
                      <line className="gl" x1="0" y1="30" x2="400" y2="30" />
                      <line className="gl" x1="0" y1="75" x2="400" y2="75" />
                      <line className="gl" x1="0" y1="120" x2="400" y2="120" />{' '}
                      <path
                        className="ar"
                        d="M0 128 C 40 124, 60 112, 90 114 S 140 96, 170 92 S 220 74, 250 70 S 300 48, 330 44 S 380 26, 400 22 L 400 150 L 0 150 Z"
                      />{' '}
                      <path
                        className="ln"
                        d="M0 128 C 40 124, 60 112, 90 114 S 140 96, 170 92 S 220 74, 250 70 S 300 48, 330 44 S 380 26, 400 22"
                      />{' '}
                    </svg>{' '}
                  </div>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
          </div>{' '}
        </div>
      </CoachingSteps>{' '}
    </section>
  );
}
