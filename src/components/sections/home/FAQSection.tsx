import { FaqItem } from '@/components/patterns/FaqItem';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function FAQSection() {
  return (
    <section className="sec" id="faq" style={{ paddingTop: '0' }} aria-labelledby="home-faq-title">
      {' '}
      <div className="wrap faq">
        {' '}
        <div className="faq-left">
          {' '}
          <SiteEyebrow>FAQ</SiteEyebrow>{' '}
          <h2 id="home-faq-title">What to know before you request coaching</h2>{' '}
        </div>{' '}
        <div className="faq-list">
          <FaqItem isOpen question={<>Who do you work with?</>}>
            <p>
              Entrepreneurs, founders, executives, and high-net-worth individuals who want a more
              individualised approach to their health.
            </p>
          </FaqItem>
          <FaqItem question={<>Is coaching online?</>}>
            <p>Yes. You can work with us from anywhere in the world.</p>
          </FaqItem>
          <FaqItem question={<>Do I need lab tests?</>}>
            <p>
              Yes, but only the ones that matter for you. Our collaborating doctor chooses your
              tests from your medical history and symptom intake form, and explains them and their
              costs before anything is arranged.
            </p>
          </FaqItem>
          <FaqItem question={<>What does the programme include?</>}>
            <p>
              Weekly lifestyle coaching, fortnightly biopsychosocial (body, mind, life) reviews, and
              a quarterly medical review with our collaborating doctor, plus weekday WhatsApp
              support.
            </p>
          </FaqItem>
          <FaqItem question={<>How long does coaching last?</>}>
            <p>
              Programmes run for a fixed term of 6, 12 or 18 months. New habits take weeks to months
              to become automatic, and most people go through two to four rounds of learning,
              testing and adjusting before they can manage their health confidently on their own. A
              fixed term gives you time for those cycles.
            </p>
          </FaqItem>
          <FaqItem question={<>What happens after I request coaching?</>}>
            <p>
              You’ll receive access to your client area, where you can book a complimentary
              30-minute discovery call with Justin.
            </p>
          </FaqItem>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
