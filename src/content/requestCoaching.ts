import type { ImageAsset } from '@/types/content';

/*
 * Request Coaching: the three-step form from the client's "Request Coaching: Flow and Rules" document
 * and the "Request Coaching journey" FigJam board. Copy is kept word for word.
 * Step 1 = questions 1 to 7, Step 2 = details and consent (the lead is saved to the CRM here),
 * Step 3 = readiness, how coaching works and the prices. Qualified leads are invited to log in and book.
 */

export type IntakeOption = {
  id: string;
  label: string;
  /** Opens a short text box under the answer */
  hasNote?: boolean;
  /** Clears every other answer in a multi-select question, and is cleared by them */
  isExclusive?: boolean;
};

export type IntakeQuestion = {
  id: string;
  title: string;
  help?: string;
  kind: 'single' | 'multi';
  options: IntakeOption[];
  /** A follow-up shown under the answers when one of them is chosen */
  followUp?: { when: string; question: IntakeQuestion };
  /** Skipped when an earlier answer matches */
  skipWhen?: { question: string; option: string };
};

const media: ImageAsset = {
  src: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1200&h=1500&fit=crop&q=80&auto=format',
  alt: 'A person sitting at the end of a wooden pier on a still mountain lake',
  width: 1200,
  height: 1500,
};

const questions: IntakeQuestion[] = [
  {
    id: 'reason',
    title: 'What brought you here today?',
    help: 'Choose one.',
    kind: 'single',
    options: [
      { id: 'energy', label: 'My energy doesn’t hold up through the day' },
      { id: 'sleep', label: 'I can’t switch off and my sleep shows it' },
      { id: 'gut-immune', label: 'My digestion or immune system keeps acting up' },
      { id: 'mood-cycle', label: 'My mood, drive, weight or menstrual cycle has shifted' },
      { id: 'optimise', label: 'I feel fine, but I want to stay sharp and age well' },
      { id: 'other', label: 'Something else', hasNote: true },
    ],
    followUp: {
      when: 'optimise',
      question: {
        id: 'optimise-focus',
        title: 'What would you most like to optimise?',
        kind: 'single',
        options: [
          { id: 'energy', label: 'Energy' },
          { id: 'body-composition', label: 'Body composition' },
          { id: 'performance', label: 'Performance' },
          { id: 'other', label: 'Something else' },
        ],
      },
    },
  },
  {
    id: 'duration',
    title: 'How long has this been going on?',
    kind: 'single',
    skipWhen: { question: 'reason', option: 'optimise' },
    options: [
      { id: 'under-3m', label: 'Under 3 months' },
      { id: '3-12m', label: '3 to 12 months' },
      { id: '1-3y', label: '1 to 3 years' },
      { id: 'over-3y', label: 'More than 3 years' },
      { id: 'optimise', label: 'Nothing is wrong, I want to optimise' },
    ],
  },
  {
    id: 'tried',
    title: 'What have you already tried?',
    help: 'Select all that apply.',
    kind: 'multi',
    options: [
      { id: 'doctor-normal', label: 'A doctor, and my results came back “normal”' },
      { id: 'health-check', label: 'A private or executive health check-up' },
      { id: 'coach', label: 'A coach, nutritionist or trainer' },
      { id: 'self-protocols', label: 'Supplements or protocols I found myself' },
      { id: 'prescribed', label: 'Hormone therapy or other prescribed treatment' },
      { id: 'nothing', label: 'Nothing yet', isExclusive: true },
    ],
  },
  {
    id: 'work',
    title: 'Which best describes your work?',
    kind: 'single',
    options: [
      { id: 'owner', label: 'I run my own business' },
      { id: 'executive', label: 'Senior executive or partner' },
      { id: 'investor', label: 'Investor or family office' },
      { id: 'public', label: 'Public-facing role or professional athlete' },
      { id: 'other', label: 'Something else' },
    ],
  },
  {
    id: 'pressure',
    title: 'When pressure builds at work or home, what does your body do first?',
    kind: 'single',
    options: [
      { id: 'tightens', label: 'Tightens up: racing heart, shallow breathing, a clenched jaw' },
      { id: 'flat', label: 'Goes flat: drained, heavy, I want to withdraw' },
      { id: 'gut', label: 'My gut reacts, or I get sick soon after' },
      { id: 'mood-cycle', label: 'My mood, libido or menstrual cycle goes off track' },
      { id: 'resilient', label: 'It holds up well and I bounce back quickly' },
    ],
  },
  {
    id: 'start',
    title: 'When would you like to start?',
    kind: 'single',
    options: [
      { id: 'this-week', label: 'This week' },
      { id: 'next-month', label: 'Next month' },
      { id: '3-months', label: 'In the next 3 months' },
      { id: '6-months', label: 'In the next 6 months' },
      { id: 'exploring', label: 'I’m still exploring' },
    ],
  },
  {
    id: 'data',
    title: 'Do you have any of these to hand?',
    help: 'Select all that apply.',
    kind: 'multi',
    options: [
      { id: 'bloods', label: 'Blood work from the last 6 months' },
      { id: 'diagnostics', label: 'Other diagnostic tests from the last 6 months' },
      { id: 'wearable', label: 'A wearable such as Oura or Whoop' },
      { id: 'none', label: 'None yet', isExclusive: true },
    ],
  },
];

const ready: IntakeQuestion = {
  id: 'ready',
  title: 'Are you ready to invest in optimising your health?',
  kind: 'single',
  options: [
    { id: 'yes', label: 'Yes, I’m ready to start' },
    { id: 'options-first', label: 'Yes, but I’d like to understand the options first' },
    { id: 'not-now', label: 'Not right now' },
  ],
};

const length: IntakeQuestion = {
  id: 'length',
  title: 'Which length feels right for you?',
  kind: 'single',
  options: [
    { id: '6m', label: '6 months' },
    { id: '12m', label: '12 months' },
    { id: '18m', label: '18 months' },
    { id: 'unsure', label: 'Not sure yet. I’d like Justin’s view' },
  ],
};

const fit: IntakeQuestion = {
  id: 'fit',
  title: 'Does this fit what you’re planning to invest in your health?',
  kind: 'single',
  options: [
    { id: 'yes', label: 'Yes' },
    { id: 'discuss', label: 'I’d like to talk it through on the call' },
    { id: 'not-now', label: 'Not right now' },
  ],
};

export const requestCoaching = {
  media,
  caption: 'One structured pathway, built around you.',
  /** "Not right now" at any Step 3 question means not ready */
  notReadyAnswer: 'not-now',
  step1: {
    title: 'Request Coaching',
    step: 'Step 1 of 3 · About 2 minutes',
    heading: 'Your body has been sending signals. Let’s read them together.',
    body: 'There are no wrong answers, and you don’t need test results to hand. Your answers mean your call starts where you are, not from scratch.',
    urgent:
      'This form isn’t for urgent medical concerns. If you need help now, contact your doctor or local emergency services.',
    start: 'Start',
    questions,
    notePlaceholder: 'Tell us in a few words',
    question: (n: number, total: number) => `Question ${n} of ${total}`,
  },
  step2: {
    step: 'Step 3 of 3',
    heading: 'Let’s start a conversation',
    body: 'Share a few details so we can get to know you.',
    detailsTitle: 'Your Details',
    fields: {
      firstName: {
        label: 'First Name',
        placeholder: 'Your first name',
        error: 'Please add your first name.',
      },
      lastName: {
        label: 'Last Name',
        placeholder: 'Your last name',
        error: 'Please add your last name.',
      },
      email: {
        label: 'Email Address',
        placeholder: 'you@example.com',
        error: 'Please add a valid email address.',
      },
      country: {
        label: 'Country of Residence',
        placeholder: 'Select your country',
        error: 'Please choose your country of residence.',
      },
      phone: {
        label: 'Mobile Number (WhatsApp preferred)',
        placeholder: 'Your WhatsApp number',
        codeLabel: 'Country code',
        hint: 'The country code fills in when you choose your country of residence.',
        error: 'Please add your mobile number.',
      },
    },
    privacyTitle: 'Privacy & Consent',
    consentBefore:
      'I agree that Autonomic Coaching may collect and use my personal details, including the health information I’ve shared, to assess my request and arrange my discovery call. I have read the',
    privacy: { label: 'Privacy Policy', href: '/privacy' },
    consentError: 'Please agree so we can assess your request.',
    marketing:
      'Send me occasional notes on health and performance from Justin, by email or WhatsApp. I can unsubscribe at any time.',
    submit: 'Log in with Zoho',
    loginNote:
      'Your account keeps your answers. If coaching is a fit, it opens your discovery call booking and health assessment.',
    confidential: 'Your information is confidential and seen only by the coaching team.',
    errorSummary: 'Please check the highlighted fields.',
  },
  step3: {
    step: 'Step 2 of 3 · About 1 minute',
    heading: 'Is now the right time?',
    body: 'Coaching with Justin is a 6- to 18-month commitment to your health. A few quick questions help us suggest the right next step.',
    ready,
    how: {
      title: 'How coaching works',
      summary:
        'Each month includes 4 lifestyle sessions, 2 coaching reviews and WhatsApp support. Fees are paid upfront.',
      more: 'What’s included',
      compare: {
        title: 'Compare coaching plans',
        intro:
          'Every plan follows the same structured pathway. Longer plans add more sessions and reviews.',
        close: 'Close',
        rowHead: 'What you get',
        rows: [
          { label: 'Lifestyle coaching sessions', values: ['24', '48', '72'] },
          { label: 'Biopsychosocial coaching reviews', values: ['12', '24', '36'] },
          { label: 'Investigative reviews', values: ['3', '5', '7'] },
          { label: 'WhatsApp support in business hours', values: [true, true, true] },
          { label: 'Physician oversight for medical decisions', values: [true, true, true] },
        ] as { label: string; values: (string | boolean)[] }[],
        feeLabel: 'Coaching fee (USD)',
        included: 'Included',
      },
      intro: 'One structured pathway, built around you. Each month includes:',
      monthly: [
        '4 lifestyle coaching sessions',
        '2 biopsychosocial coaching reviews',
        'WhatsApp support during business hours',
      ],
      review:
        'Every three months, an investigative review looks at your results and adjusts your plan. Any medical decision is made by a licensed physician working alongside the team.',
    },
    options: {
      title: 'Your options',
      plans: [
        {
          id: '6m',
          length: '6 months',
          includes: '24 lifestyle sessions, 12 reviews, 3 investigative reviews.',
          fee: 'Coaching fee USD 11,111.11',
        },
        {
          id: '12m',
          length: '12 months',
          includes: '48 lifestyle sessions, 24 reviews, 5 investigative reviews.',
          fee: 'Coaching fee USD 18,888.88',
        },
        {
          id: '18m',
          length: '18 months',
          includes: '72 lifestyle sessions, 36 reviews, 7 investigative reviews.',
          fee: 'Coaching fee USD 22,222.22',
        },
      ],
      note: 'Coaching fees are paid upfront. Tests, supplements and any prescribed treatment depend on what you need, so they’re quoted after your baseline review. Nothing is added without your agreement.',
    },
    length,
    fit,
  },
  nav: {
    back: 'Back',
    next: 'Continue',
    finish: 'See my next step',
    saved: 'Saved',
    progress: 'Request progress',
  },
  qualified: {
    eyebrow: 'You’re in',
    title: 'We’re excited to have you join us on this journey.',
    welcome: (name: string) =>
      name ? `Welcome, ${name}. We’re glad you’re here.` : 'Welcome. We’re glad you’re here.',
    body: 'Your next step is a free 30-minute discovery call with Justin. Calls run on Tuesdays, and you can start your health assessment while you wait.',
    nextTitle: 'What happens next',
    next: [
      { title: 'Book your discovery call', when: 'Now, on a Tuesday' },
      { title: 'Your health assessment', when: 'Before the call, about 15 minutes' },
      { title: 'Your coaching plan', when: 'After your call' },
    ],
    cta: 'Book your discovery call',
    after: 'We’ve also emailed you a link back to your client area.',
  },
  notReady: {
    title: 'Thank you. We’ve saved your details.',
    body: [
      'Whenever you’re ready, come back and pick up where you left off. We’ll be here.',
      'In the meantime, Justin’s book Responsive Living is a good place to start. It looks at why so many of us feel on guard all the time, and how to respond rather than react.',
    ],
    cta: 'Order Responsive Living on Amazon',
    /** The decision on the Flow and Rules doc: the order button links to Amazon */
    href: 'https://www.amazon.com/s?k=Responsive+Living+Justin+Maguire',
    newsletter: {
      title: 'Notes from Justin',
      body: 'Occasional notes on health and performance. Unsubscribe at any time.',
      label: 'Email address',
      submit: 'Subscribe',
      done: 'You’re subscribed. The first note is on its way.',
    },
    restart: 'Change my answers',
  },
};

/** Step 1 questions that apply, given the answers so far */
export function activeQuestions(answers: Record<string, string[]>): IntakeQuestion[] {
  return questions.filter(
    (q) => !q.skipWhen || !(answers[q.skipWhen.question] ?? []).includes(q.skipWhen.option),
  );
}
