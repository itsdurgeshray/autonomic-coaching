/* "Request Coaching with Justin Maguire" landing page. Copy from the client's Autonomic Coaching Website doc, verbatim. */

export const requestLanding = {
  hero: {
    title: 'Request Coaching with Justin Maguire',
    body: 'Private, science-led, one-to-one coaching for self-made founders and executives. Take a two-minute assessment, then book a free 30-minute discovery call with Justin.',
  },
  form: {
    eyebrow: 'Your first step',
    title: 'Your body has been sending signals. Let’s read them together.',
    step: 'Step 1 of 4. About 2 minutes. No wrong answers, and no test results needed.',
    question: 'What brought you here today?',
    help: 'Choose one.',
    options: [
      { id: 'energy', label: 'My energy doesn’t hold up through the day' },
      { id: 'sleep', label: 'I can’t switch off, and my sleep shows it' },
      { id: 'gut-immune', label: 'My digestion or immune system keeps acting up' },
      { id: 'mood-cycle', label: 'My mood, drive, weight, or menstrual cycle has shifted' },
      { id: 'optimise', label: 'I feel fine, but I want to stay sharp and age well' },
      { id: 'other', label: 'Something else' },
    ],
    cta: 'Continue',
    note: 'This form isn’t for urgent medical concerns. Every request is treated with discretion.',
  },
  process: {
    title: 'What happens next',
    steps: [
      {
        title: 'Answer a few questions',
        body: 'Seven short questions, about two minutes. No test results needed.',
      },
      {
        title: 'Share your details',
        body: 'Your contact details and consent, so the Autonomic Coaching team can follow up.',
      },
      {
        title: 'Confirm it’s the right time',
        body: 'We explain how coaching works, including fees, so you can decide whether now is the right time for you.',
      },
      {
        title: 'Book your discovery call',
        body: 'Log in to your client area and choose a Tuesday for a free 30-minute video call with Justin. You can also complete the optional health assessment there, any time before the call.',
      },
      {
        title: 'Begin coaching',
        body: 'If it’s a fit, you review your contract and itemized quotation, then a baseline review sets your priorities. If it isn’t, Justin will point you to better support. Programs run 6 to 18 months.',
      },
    ],
  },
  quote: {
    title: 'What coaching means to Justin',
    video: 'Video: Justin on what coaching means to him',
    text: 'I don’t want someone to become dependent on another person to make every decision about their health. I want them to have the knowledge and confidence to take part in those decisions.',
    name: 'Justin Maguire',
    role: 'Founder and Scientist, Autonomic Coaching',
    credentials:
      'BSc (Hons) Nutritional Science. Postgraduate Diploma in Functional Blood Chemistry Analysis. MSc Neuroscience and Psychology of Mental Health (in progress).',
  },
  outcomes: {
    title: 'What coaching aims to support',
    intro:
      'Coaching looks at how your body produces, uses, regulates, and recovers energy, and how that interacts with your psychology, behavior, and environment.',
    items: [
      {
        n: '01',
        title: 'Physiological resilience',
        body: 'Capacity, recovery and adaptation',
        icon: 'i-heartbeat',
      },
      { n: '02', title: 'Cognitive Clarity', body: 'Focus and decision-making', icon: 'i-brain' },
      {
        n: '03',
        title: 'Psychological Regulation',
        body: 'Stress and changing demands',
        icon: 'i-wave-sine',
      },
      {
        n: '04',
        title: 'Lived Experience',
        body: 'How you experience your health and take part in the life you’ve built',
        icon: 'i-sun-horizon',
      },
      {
        n: '05',
        title: 'Health Autonomy',
        body: 'Reading your own results and taking part in decisions',
        icon: 'i-compass',
      },
    ],
    notes: [
      'Coaching is a two-way exchange: your observations matter as much as the objective information we collect.',
      'Each month includes four coaching sessions, two reviews, a dietary program, and WhatsApp support during business hours.',
      'Coaching doesn’t diagnose or prescribe, and it doesn’t replace medical care. A collaborating licensed doctor handles medical decisions. No specific outcome is guaranteed.',
    ],
  },
  testimonials: {
    title: 'Still wondering if it works?',
    intro: 'Listen to those who’ve already experienced the shift.',
    videos: [
      'Jan Smarchevski',
      'Joe Tong',
      'Dr. Dome',
      'Kris Gethin',
      'Miriam Gubovicova',
      'Shirley Seber',
    ],
    consent: 'Published with each client’s consent. Individual experiences vary.',
    written: [
      {
        quote:
          'Being in the medical field myself, I was blown away by how detailed and accurate Justin’s approach was. He explained everything clearly, improved my health drastically, and I’m forever thankful. This isn’t coaching. This is transformative healthcare.',
        name: 'IFBB Pro Joe Tong',
      },
      {
        quote:
          'Improved health tenfold. My energy, body composition, and stress levels transformed simultaneously. The best investment I’ve ever made.',
        name: 'Mete Karan',
      },
      {
        quote:
          'Justin figured out what several other practitioners couldn’t. The approach is incredibly thorough and comprehensive. I’m so grateful. I finally healed after years of frustration. The entire team is skilled, intuitive, and deeply caring.',
        name: 'Julianne Keehan',
      },
      {
        quote:
          'Justin helped me go from no menstrual cycle to a stable 28-day cycle over a year, and that was during high stress. His knowledge is immense, and his heart even bigger. I trust him entirely.',
        name: 'Isabelle Schreuder',
      },
      {
        quote:
          'Sharper thinking, improved sleep, better digestion, emotional clarity, and sexual confidence. The impact of Justin’s methods has been profound. I now feel robust, focused, and resilient, and that’s after years of confusion from other providers.',
        name: 'Alar Ojastu',
      },
      {
        quote:
          'I’ve been sick for years and had given up hope. Justin didn’t just treat me. He walked with me emotionally, mentally, and medically. Weekly access, deep lab work, compassion beyond words. This is the care I wish I had years ago. Justin and his team gave me light and hope.',
        name: 'Gitty Menczer',
      },
    ],
  },
  closing: {
    title: 'Ready to request coaching?',
    body: [
      'You’ve invested in building your success. Now invest in understanding yourself.',
      'You already have access to plenty of health information. What’s harder to find is someone who can say what it means for you.',
      'The first step takes about two minutes.',
    ],
  },
  contact: {
    title: 'Contact us',
    body: 'Questions before you start? Read our',
    faq: { label: 'FAQ', href: '/faq' },
    or: ', or email',
    email: 'justin@autonomiccoaching.com',
    whatsapp:
      'Current clients can reach the team on WhatsApp, Monday to Friday, 08:00 to 17:00 CAT.',
    socials: [
      { label: 'Instagram', icon: 'i-instagram-logo', href: 'https://www.instagram.com/' },
      { label: 'LinkedIn', icon: 'i-linkedin-logo', href: 'https://www.linkedin.com/' },
      { label: 'YouTube', icon: 'i-youtube-logo', href: 'https://www.youtube.com/' },
    ],
    signoff: 'Beyond performance. Towards a life more fully experienced.',
  },
};
