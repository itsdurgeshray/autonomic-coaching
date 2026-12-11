import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function IsThisAboutMeSection() {
  return (
    <section className="sec pt0" aria-labelledby="contact-considering-title">
      <div className="wrap begin">
        <h2 id="contact-considering-title">Are you considering coaching?</h2>
        <div>
          <p className="body">
            Coaching begins with a short application. Answer a few questions about your health and
            circumstances. If coaching seems like the right fit, you’ll be invited to book a
            complimentary 30-minute discovery call with Justin.
          </p>
          <p className="body">
            Your enquiry is handled confidentially. We respond within one business day, and
            submitting an application does not commit you to coaching.
          </p>
          <div className="begin-cta">
            <SiteButton href="/request-coaching" variant="primary">
              Request Coaching <Icon name="arrow" />
            </SiteButton>
          </div>
          <p className="discreet">
            <Icon name="i-lock-simple" className="pi" />
            We reply to every request within one business day. Sending a request doesn’t commit you
            to anything.
          </p>
        </div>
      </div>
    </section>
  );
}
