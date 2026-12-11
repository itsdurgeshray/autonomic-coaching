import { Icon, type IconProps } from '@/components/ui/Icon';

const FOLLOW: { label: string; icon: IconProps['name'] }[] = [
  { label: 'Instagram', icon: 'i-instagram-logo' },
  { label: 'LinkedIn', icon: 'i-linkedin-logo' },
  { label: 'YouTube', icon: 'i-youtube-logo' },
];

export function ExistingClientSection() {
  return (
    <section className="sec pt0" aria-labelledby="contact-existing-title">
      <div className="wrap">
        <div className="direct">
          <span className="ic soft">
            <Icon name="i-whatsapp-logo" className="pi" />
          </span>
          <div>
            <h2 id="contact-existing-title">Are you an existing client?</h2>
            <p className="body">
              For coaching-related questions and support, contact the team on WhatsApp. Messages are
              acknowledged within one business day, Monday to Friday, during business hours.
            </p>
            <p className="body">
              WhatsApp is not an emergency service. For urgent medical concerns, contact your local
              emergency services.
            </p>
          </div>
        </div>
        <div className="follow">
          <h2 className="follow-t">Follow Autonomic Coaching</h2>
          <ul role="list">
            {FOLLOW.map((f) => (
              <li key={f.label}>
                <Icon name={f.icon} className="pi" />
                {f.label}
              </li>
            ))}
          </ul>
          <p className="follow-tag">Beyond performance. Towards a life more fully experienced.</p>
        </div>
      </div>
    </section>
  );
}
