import { FaqItem } from '@/components/patterns/FaqItem';

export function FAQsSection() {
  return (
    <section className="sec pt0" aria-labelledby="responsive-living-faqs-title">
      {' '}
      <div className="wrap faq">
        {' '}
        <div className="faq-left">
          {' '}
          <h2 id="responsive-living-faqs-title">FAQs</h2>{' '}
        </div>{' '}
        <div className="faq-list">
          <FaqItem isOpen question={<>What is Responsive Living?</>}>
            <p>
              Responsive Living is the practice of understanding your biology, psychology and daily
              life together, and adapting as each changes. It’s also the title of Justin Maguire’s
              book, which explores this approach through one man’s story.
            </p>
          </FaqItem>
          <FaqItem question={<>Is this book medical advice?</>}>
            <p>
              No. The book is for educational purposes and isn’t a substitute for medical advice,
              diagnosis or treatment. Talk to a qualified healthcare provider before making
              decisions about your health. For urgent concerns, contact your doctor or emergency
              services.
            </p>
          </FaqItem>
          <FaqItem question={<>Is the book only about allergies?</>}>
            <p>
              No. The story follows a man whose symptoms centre on allergies, gut and skin trouble,
              but the book also explores energy, thyroid, hormones, stress and the nervous system.
            </p>
          </FaqItem>
          <FaqItem question={<>Does the book tell me what to take?</>}>
            <p>
              It explains how different approaches work and includes reference notes on protocols.
              These are educational examples, not personalised recommendations. What may be
              appropriate for you depends on your health history, clinical context and guidance from
              a qualified clinician.
            </p>
          </FaqItem>
          <FaqItem question={<>Do I need lab work to read the book?</>}>
            <p>
              No. You can read the book without it. Lab work can help when you want to apply the
              ideas, and the later chapters explain what it can and can’t tell you.
            </p>
          </FaqItem>
          <FaqItem question={<>How is this different from biohacking?</>}>
            <p>
              Biohacking can focus on tools, techniques or protocols. Responsive Living starts by
              exploring how your biology, psychology and daily life interact, using that broader
              understanding to inform your choices.
            </p>
          </FaqItem>
          <FaqItem question={<>Is there an audiobook?</>}>
            <p>Yes. It’s available on Audible, Spotify and Apple.</p>
          </FaqItem>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
