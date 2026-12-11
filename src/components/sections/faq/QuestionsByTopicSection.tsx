import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { FaqItem } from '@/components/patterns/FaqItem';

export function QuestionsByTopicSection() {
  return (
    <section className="sec pt0" id="answers" aria-labelledby="faq-questionsbytopic-title">
      <div className="wrap answers">
        <nav className="tnav" aria-label="Topics">
          <a href="#t-fit" data-t="fit">
            <span className="ic">
              <Icon name="i-heartbeat" className="pi" />
            </span>
            <span>Find out whether Autonomic Coaching is right for you</span>
            <span className="n">8</span>
          </a>
          <a href="#t-process" data-t="process">
            <span className="ic">
              <Icon name="i-path" className="pi" />
            </span>
            <span>How the coaching process works</span>
            <span className="n">8</span>
          </a>
          <a href="#t-commitment" data-t="commitment">
            <span className="ic">
              <Icon name="i-wallet" className="pi" />
            </span>
            <span>Your commitment & investment</span>
            <span className="n">4</span>
          </a>
          <a href="#t-medical" data-t="medical">
            <span className="ic">
              <Icon name="i-stethoscope" className="pi" />
            </span>
            <span>Medical oversight & international access</span>
            <span className="n">2</span>
          </a>
          <a href="#t-privacy" data-t="privacy">
            <span className="ic">
              <Icon name="i-lock-simple" className="pi" />
            </span>
            <span>Your privacy & personal information</span>
            <span className="n">2</span>
          </a>
        </nav>
        <div>
          <div className="group" data-g="fit">
            <div className="g-head" id="t-fit">
              <h2 id="faq-questionsbytopic-title">
                Find out whether Autonomic Coaching is right for you
              </h2>
              <p>Understand what coaching involves and whether it fits your needs.</p>
            </div>
            <div className="faq-list">
              <FaqItem id="fit-1" question={<>What exactly is Autonomic Coaching?</>}>
                <p>
                  Autonomic Coaching is private, science-led, one-to-one health coaching for
                  self-made entrepreneurs, founders and executives. Justin Maguire and the team look
                  at how your body produces, uses, regulates and recovers energy. They consider this
                  alongside your psychology, behaviour and environment.
                </p>
                <p>
                  Your health history, relevant test results and daily observations all contribute
                  to the picture. The team interprets this information in the context of your
                  circumstances and uses it to guide an evolving coaching plan. A collaborating
                  licensed doctor oversees medical assessment and decisions that fall outside the
                  scope of coaching.
                </p>
              </FaqItem>
              <FaqItem id="fit-2" question={<>Who is Autonomic Coaching for?</>}>
                <p>
                  Coaching is for people who have built something significant and want to better
                  understand their health and how it relates to the life they’ve created. Some
                  notice changes in their energy, sleep, focus or recovery. Others feel well and
                  want to understand their health more deeply, maintain their capacity and make
                  informed decisions as they age.
                </p>
                <p>
                  You don’t need a diagnosis to begin. Your discovery call explores your
                  circumstances and goals. If something requires medical assessment, you’ll be
                  referred to the appropriate medical professional.
                </p>
              </FaqItem>
              <FaqItem id="fit-3" question={<>I’m performing well. Why would I need coaching?</>}>
                <p>
                  Strong performance doesn’t always reveal what it takes to sustain it. Coaching
                  helps you understand factors that may influence your energy, health and recovery.
                  It explores how you respond to everyday demands and where changes in your approach
                  may be worth considering.
                </p>
                <p>
                  You don’t need to be struggling to benefit from a better understanding of your
                  health. No specific outcome is guaranteed.
                </p>
              </FaqItem>
              <FaqItem id="fit-4" question={<>What does coaching aim to support?</>}>
                <p>Coaching aims to support five dimensions of health and lived experience:</p>
                <ul>
                  <li>Physiological: Your capacity, recovery and ability to adapt.</li>
                  <li>Cognitive: Your focus, clarity and decision-making.</li>
                  <li>Psychological: How you respond to stress and changing demands.</li>
                  <li>Perceptual: How you experience your body and health.</li>
                  <li>Existential: How fully you participate in the life you’ve built.</li>
                </ul>
                <p>
                  These dimensions help guide the coaching process. Your priorities depend on your
                  circumstances and what you want to understand.
                </p>
              </FaqItem>
              <FaqItem id="fit-5" question={<>What does health autonomy mean?</>}>
                <p>
                  Health autonomy means understanding your health well enough to take an active part
                  in decisions about it. Coaching is a two-way exchange. Your observations and
                  experiences matter as much as the objective information you collect.
                </p>
                <p>
                  The aim is to help you understand what your results may mean in the context of
                  your life, ask informed questions and participate more confidently in decisions
                  about your health.
                </p>
              </FaqItem>
              <FaqItem
                id="fit-6"
                question={<>How is this different from conventional healthcare?</>}
              >
                <p>
                  Medical care assesses symptoms, investigates health concerns, makes diagnoses and
                  determines treatment. Coaching takes a broader view of how your biology,
                  psychology, behaviour and environment interact. It helps you explore relevant
                  health information, implement agreed lifestyle changes and review your progress
                  over time.
                </p>
                <p>
                  The two approaches can work alongside each other. Coaching does not replace
                  medical care.
                </p>
              </FaqItem>
              <FaqItem id="fit-7" question={<>Is Justin a doctor?</>}>
                <p>
                  No. Justin Maguire is a nutritional scientist and the founder of Autonomic
                  Coaching. He holds a BSc (Hons) in Nutritional Science and a Postgraduate Diploma
                  in Functional Blood Chemistry Analysis. He is also completing an MSc in
                  Neuroscience and Psychology of Mental Health.
                </p>
                <p>
                  Justin does not diagnose medical conditions or prescribe treatment. Those
                  decisions remain with the collaborating licensed doctor.
                </p>
              </FaqItem>
              <FaqItem
                id="fit-8"
                question={
                  <>What if I don’t know what I need, or struggle to describe how I feel?</>
                }
              >
                <p>
                  You don’t need to have everything figured out before you start. Structured
                  questions, your own observations and any relevant information you already have can
                  help guide the conversation.
                </p>
                <p>
                  If a session feels like too much, the team can adjust the pace and priorities. If
                  coaching isn’t the right fit, Justin will help point you towards more appropriate
                  support.
                </p>
              </FaqItem>
            </div>
          </div>
          <div className="group" data-g="process">
            <div className="g-head" id="t-process">
              <h2>How the coaching process works</h2>
              <p>From your first request to your monthly coaching sessions.</p>
            </div>
            <div className="faq-list">
              <FaqItem id="process-1" question={<>How do I get started?</>}>
                <p>Coaching begins with an application and follows five steps.</p>
                <ul>
                  <li>Answer seven short questions. The assessment takes about two minutes.</li>
                  <li>
                    Share your details. Provide the information needed to consider your request.
                  </li>
                  <li>
                    Review the programme and fees. You’ll see the available contract lengths and
                    their costs.
                  </li>
                  <li>
                    Book your discovery call. If you’re ready to explore coaching, log in to your
                    client area and choose a time.
                  </li>
                  <li>
                    Speak with Justin. Discuss your circumstances and decide whether to proceed.
                  </li>
                </ul>
              </FaqItem>
              <FaqItem id="process-2" question={<>What happens on the discovery call?</>}>
                <p>
                  The discovery call is a complimentary 30-minute video conversation with Justin,
                  available on Tuesdays. You’ll discuss relevant aspects of your health history,
                  lifestyle, concerns and goals. Justin will also help you understand whether the
                  programme fits your needs. There’s no commitment to enrol.
                </p>
                <p>
                  Recent test results can help make the conversation more useful, but you don’t need
                  to organise everything beforehand.
                </p>
                <p>
                  If coaching seems like a good fit, you’ll receive a contract and itemised
                  quotation to review before making a decision. If it isn’t the right fit, Justin
                  will help point you towards more appropriate support.
                </p>
              </FaqItem>
              <FaqItem
                id="process-3"
                question={<>Do I need to complete the health assessment before the call?</>}
              >
                <p>
                  No. The health assessment is optional and does not prevent you from booking a
                  discovery call. You’ll find it in your client area and can complete it any time
                  before your call. Sharing more information beforehand can help Justin prepare for
                  a more useful conversation.
                </p>
              </FaqItem>
              <FaqItem id="process-4" question={<>What happens once I’m accepted?</>}>
                <p>
                  Before your first session, you’ll review and sign your contract and itemised
                  quotation. You’ll then complete the required paperwork and onboarding.
                </p>
                <p>
                  During onboarding, the team agrees on your device setup and data sharing
                  arrangements. Your baseline investigative review then helps establish an initial
                  reference point and inform your coaching priorities.
                </p>
              </FaqItem>
              <FaqItem id="process-5" question={<>What does the programme include each month?</>}>
                <p>Your monthly programme includes:</p>
                <ul>
                  <li>Four lifestyle coaching sessions.</li>
                  <li>Two biopsychosocial coaching reviews.</li>
                  <li>A dietary programme that may be adapted as your coaching progresses.</li>
                  <li>
                    WhatsApp support, Monday to Friday, 08:00–17:00 CAT. Messages are acknowledged
                    within one business day. WhatsApp is not an emergency service.
                  </li>
                </ul>
                <p>
                  Biopsychosocial reviews take place on Mondays or Fridays, while investigative
                  reviews take place on Wednesdays. Available appointment times are shared with you
                  so you can select a suitable slot. All session times use Central Africa Time (CAT,
                  UTC+2).
                </p>
              </FaqItem>
              <FaqItem id="process-6" question={<>What are the seven markers?</>}>
                <p>
                  At each biopsychosocial review, you score seven areas on a scale from 0 to 10:
                </p>
                <ul>
                  <li>Sleep and recovery.</li>
                  <li>Calm and stress recovery.</li>
                  <li>Energy and daily capacity.</li>
                  <li>Digestion.</li>
                  <li>Activity and exertion tolerance.</li>
                  <li>Mood.</li>
                  <li>Participation in daily life.</li>
                </ul>
                <p>
                  These markers help you and the team track changes over time. They are coaching
                  tools, not diagnostic tests.
                </p>
              </FaqItem>
              <FaqItem id="process-7" question={<>Do I need new blood tests before starting?</>}>
                <p>
                  Not necessarily. You can discuss existing test results during your initial
                  consultation. If further testing may be useful, the collaborating doctor decides
                  what is appropriate. The team explains the recommended tests and their costs
                  before arranging anything.
                </p>
              </FaqItem>
              <FaqItem id="process-8" question={<>Do I need devices?</>}>
                <p>
                  The team may recommend tracking devices such as the Oura Ring 5, FreeStyle Libre 3
                  Plus and Kinsa QuickCare to monitor selected measures, such as sleep, glucose or
                  temperature, where appropriate.
                </p>
                <p>
                  These devices are not included in the programme fee. If you already own equivalent
                  equipment, it may be suitable. The team agrees on your tracking setup during
                  onboarding.
                </p>
              </FaqItem>
            </div>
          </div>
          <div className="group" data-g="commitment">
            <div className="g-head" id="t-commitment">
              <h2>Your commitment & investment</h2>
              <p>Contract length, what’s included, and cancellation.</p>
            </div>
            <div className="faq-list">
              <FaqItem id="commitment-1" question={<>How long does the programme run?</>}>
                <p>
                  New habits take weeks to months to become automatic, and most people go through
                  two to four rounds of learning, testing and adjusting before they can manage their
                  health confidently on their own.
                </p>
                <p>
                  You can choose a 6-, 12- or 18-month contract since a fixed term gives you time
                  for those cycles. The programme allows you time to review relevant information,
                  reflect on progress and adapt coaching priorities as your circumstances evolve.
                </p>
                <p>
                  Investigative reviews take place at baseline and every three months: 6 months, 3
                  reviews; 12 months, 5 reviews; 18 months, 7 reviews.
                </p>
              </FaqItem>
              <FaqItem id="commitment-2" question={<>How much does it cost?</>}>
                <p>
                  Fees depend on your chosen contract length and are quoted in US dollars (USD).
                  Payment is made upfront by EFT or bank transfer, Wise, cryptocurrency or PayPal.
                </p>
                <p>
                  You’ll see the fees for all three contract options on the request form before
                  booking a discovery call. Before enrolling, you’ll also receive a written,
                  itemised quotation.
                </p>
              </FaqItem>
              <FaqItem id="commitment-3" question={<>What isn’t included in the fee?</>}>
                <p>The following costs are separate from the coaching fee:</p>
                <ul>
                  <li>Laboratory panels and functional testing.</li>
                  <li>Supplements.</li>
                  <li>Treatment recommended by the collaborating doctor.</li>
                  <li>Exercise equipment or gym membership.</li>
                  <li>Shipping and import fees.</li>
                  <li>Tracking devices.</li>
                </ul>
                <p>
                  Any additional costs, including physician fees, are confirmed in your quotation.
                  Nothing is arranged without your agreement.
                </p>
              </FaqItem>
              <FaqItem id="commitment-4" question={<>Can I cancel my contract?</>}>
                <p>
                  You can request cancellation by sending written notice to the team. The refund is
                  based on the remaining prepaid value, less a cancellation charge capped at 50% of
                  that remaining value.
                </p>
                <p>
                  Where applicable, cancellation rights and notice requirements are set out in your
                  contract and explained before enrolment.
                </p>
              </FaqItem>
            </div>
          </div>
          <div className="group" data-g="medical">
            <div className="g-head" id="t-medical">
              <h2>Medical oversight & international access</h2>
              <p>How the medical side works, and joining from outside South Africa.</p>
            </div>
            <div className="faq-list">
              <FaqItem
                id="medical-1"
                question={<>How does the collaborating doctor fit into the programme?</>}
              >
                <p>
                  Autonomic Coaching does not replace medical care. A collaborating licensed doctor
                  handles medical assessment, diagnosis and decisions about testing, treatment or
                  prescriptions. Coaches do not diagnose, prescribe medication or change prescribed
                  treatment.
                </p>
                <p>
                  Where your doctor considers it appropriate, individually compounded treatment
                  usually begins around weeks 6-8, prescribed and monitored by the doctor. Your
                  coaching supports you through it.
                </p>
                <p>
                  You can request an additional telemedicine review with the doctor. Any physician
                  fees are confirmed in writing before care is arranged.
                </p>
              </FaqItem>
              <FaqItem id="medical-2" question={<>Can I join from outside South Africa?</>}>
                <p>
                  Yes. Coaching sessions use Central Africa Time (CAT), and the collaborating doctor
                  is based in South Africa.
                </p>
                <p>
                  If you live outside South Africa, medical care must be coordinated with a
                  physician appropriately registered to practise in your country. The team can
                  discuss coordination with your local practitioner, where appropriate.
                </p>
              </FaqItem>
            </div>
          </div>
          <div className="group" data-g="privacy">
            <div className="g-head" id="t-privacy">
              <h2>Your privacy & personal information</h2>
              <p>How your information is handled.</p>
            </div>
            <div className="faq-list">
              <FaqItem id="privacy-1" question={<>How is my information handled?</>}>
                <p>
                  Every request is treated with discretion. Autonomic Coaching handles personal
                  information in accordance with its Privacy Policy and applicable data-protection
                  laws, including South Africa’s Protection of Personal Information Act (POPIA).
                </p>
                <p>
                  Information is used to provide the programme and, where authorised, coordinate
                  care with relevant providers. The team explains any required information sharing
                  before you enrol. You can withdraw optional sharing permissions.
                </p>
                <p>
                  You can also request access to, correction of or deletion of your information,
                  subject to applicable law and record-retention requirements. Read the{' '}
                  <Link href="/privacy">Privacy Policy</Link> for more details. You can send
                  privacy-related requests to{' '}
                  <a href="mailto:justin@autonomiccoaching.com">justin@autonomiccoaching.com</a>.
                </p>
              </FaqItem>
              <FaqItem id="privacy-2" question={<>Will you share my story or identity?</>}>
                <p>
                  Not without your separate permission. The team publishes client stories or
                  testimonials only with the client’s consent.
                </p>
              </FaqItem>
            </div>
          </div>
          <p className="empty" id="empty">
            0
          </p>
        </div>
      </div>
    </section>
  );
}
