import { Icon } from '@/components/ui/Icon';

export function PreferToWriteDirectlySection() {
  return (
    <section className="sec pt0" aria-labelledby="contact-prefertowritedirectly-title">
      {' '}
      <div className="wrap">
        {' '}
        <div className="direct">
          {' '}
          <span className="ic soft">
            <Icon name="i-envelope-simple" className="pi" />
          </span>{' '}
          <div>
            {' '}
            <h2 id="contact-prefertowritedirectly-title">Would you prefer to write to us?</h2>{' '}
            <p className="body">
              For general enquiries, media and speaking opportunities, partnerships or client
              referrals, email Justin directly at{' '}
              <a href="mailto:justin@autonomiccoaching.com">justin@autonomiccoaching.com</a>.
            </p>
            <p className="body">
              For current client support, you can reach the team on WhatsApp Monday to Friday,
              08:00–17:00 CAT.
            </p>{' '}
          </div>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
