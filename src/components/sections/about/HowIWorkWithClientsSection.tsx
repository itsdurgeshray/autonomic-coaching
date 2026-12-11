import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function HowIWorkWithClientsSection() {
  return (
    <section className="sec pt0" aria-labelledby="about-howiworkwithclients-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="head shead-row">
          {' '}
          <div>
            <h2 id="about-howiworkwithclients-title">How Justin works with clients</h2>
            <p className="lede">Your health journey starts with understanding you.</p>
          </div>{' '}
          <SiteButton href="/request-coaching" variant="primary" className="head-act">
            Request Coaching <Icon name="arrow" />
          </SiteButton>{' '}
        </div>{' '}
        <div className="qgrid">
          <div className="qcard">
            <span className="n">01</span>
            <h3>Start with a short assessment</h3>
            <p>Answer seven questions in about two minutes. You don’t need any test results.</p>
          </div>
          <div className="qcard">
            <span className="n">02</span>
            <h3>Share your details</h3>
            <p>
              Provide your contact details and the necessary consent for the Autonomic Coaching team
              to contact you about your application.
            </p>
          </div>
          <div className="qcard">
            <span className="n">03</span>
            <h3>Understand the programme before committing</h3>
            <p>
              We’ll explain how coaching works, what each programme includes and its fees, so you
              can decide whether the timing and commitment are right for you.
            </p>
          </div>
          <div className="qcard">
            <span className="n">04</span>
            <h3>Book your discovery call with Justin</h3>
            <p>
              Log in to your client area and book a free 30-minute video call with Justin, available
              on Tuesdays. You can complete an optional health assessment beforehand to provide
              additional context.
            </p>
          </div>
          <div className="qcard">
            <span className="n">05</span>
            <h3>Begin your coaching journey</h3>
            <p>
              If it’s a good fit, you’ll receive a contract and itemised quotation to review before
              committing. Once onboarding is complete, a baseline review establishes your initial
              coaching priorities. If coaching isn’t the right fit, Justin will point you towards
              more suitable support.
            </p>
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
