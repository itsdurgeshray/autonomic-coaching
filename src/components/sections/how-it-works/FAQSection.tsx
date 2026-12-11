import { FaqItem } from '@/components/patterns/FaqItem';

export function FAQSection() {
  return (
    <section className="sec pt0" aria-labelledby="how-it-works-faq-title">
      {' '}
      <div className="wrap faq">
        {' '}
        <div className="faq-left">
          <h2 id="how-it-works-faq-title">Find answers to common questions about coaching</h2>
        </div>{' '}
        <div className="faq-list">
          <FaqItem isOpen question={<>Do I need blood tests before starting?</>}>
            <p>
              Yes, but only the ones that matter for you. Our collaborating doctor chooses your
              tests from your medical history and symptom intake form, and explains them and their
              costs before anything is arranged.
            </p>
          </FaqItem>
          <FaqItem question={<>Does coaching replace my doctor?</>}>
            <p>
              No. Coaching works alongside medical care, not instead of it. Our collaborating
              licensed doctor provides the programme’s scheduled quarterly medical reviews and is
              responsible for medical assessments, diagnoses, testing and treatment decisions within
              their scope of practice. Where your doctor considers it appropriate, individually
              compounded treatment usually begins around weeks 6-8, prescribed and monitored by the
              doctor. Your coaching supports you through it.
            </p>
          </FaqItem>
          <FaqItem question={<>Does coaching guarantee results?</>}>
            <p>
              No specific outcome can be guaranteed. Your progress depends on your health,
              circumstances and how your body responds to the changes you make. Coaching provides
              ongoing guidance and reviews to help you understand and adapt that process.
            </p>
          </FaqItem>
          <FaqItem question={<>Can I join if I live outside South Africa?</>}>
            <p>
              Yes. Coaching sessions take place in CAT, and the collaborating doctor is based in
              South Africa. If you live elsewhere, any medical assessment, testing or treatment may
              need to be arranged with a physician licensed to practise in your country.
            </p>
          </FaqItem>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
