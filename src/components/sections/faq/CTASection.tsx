import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export function CTASection() {
  return (
    <section className="final dark" aria-labelledby="faq-cta-title">
      {' '}
      <div className="wrap">
        {' '}
        <h2 id="faq-cta-title">Take the first step towards understanding your health</h2>{' '}
        <p className="lede">
          You’ve invested in building your success. Take two minutes to explore how coaching may
          help you better understand your health and its relationship to the life you’ve created.
        </p>{' '}
        <SiteButton href="/request-coaching" variant="pill">
          Request Coaching <Icon name="arrow" />
        </SiteButton>
        <p className="fine-print">
          Still have a question? Email{' '}
          <a href="mailto:justin@autonomiccoaching.com">justin@autonomiccoaching.com</a>.
        </p>{' '}
      </div>{' '}
    </section>
  );
}
