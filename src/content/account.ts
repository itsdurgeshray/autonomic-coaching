import type { ImageAsset } from '@/types/content';

const lakeImage: ImageAsset = {
  src: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1200&h=1500&fit=crop&q=80&auto=format',
  alt: 'A person sitting at the end of a wooden pier on a still mountain lake',
  width: 1200,
  height: 1500,
};

export const authCopy = {
  media: lakeImage,
  caption: 'Scientist-led, one-to-one health coaching begins with understanding your situation.',
  title: 'Start your coaching journey',
  intro:
    'Log in to book your free discovery call with Justin. While you wait for your call, you can start your health assessment.',
  provider: 'Continue with Zoho',
  connecting: 'Connecting to Zoho…',
  consentBefore: 'I agree to the',
  privacy: { label: 'Privacy Policy', href: '/privacy' },
  consentJoin: 'and',
  terms: { label: 'Terms and Conditions', href: '/terms' },
  consentError: 'Please agree to the Privacy Policy and Terms and Conditions to continue.',
  signedInAs: 'You’re signed in as',
  continue: 'Continue',
  signOut: 'Sign out',
};

export const journeySteps = [
  { id: 'request', label: 'Request coaching' },
  { id: 'call', label: 'Discovery call' },
  { id: 'assessment', label: 'Health assessment' },
] as const;

export const profileCopy = {
  media: lakeImage,
  caption: 'You don’t need all the answers to begin.',
  title: 'Set up your profile',
  step: 'Your profile',
  consents: {
    educational: {
      label:
        'I understand this assessment gives educational insight into symptom patterns. It is not a diagnosis, and no definite health status should be assumed from symptoms alone.',
    },
    data: {
      before:
        'I consent to Autonomic Coaching collecting and processing my health information to provide this assessment, in line with the',
      privacy: { label: 'Privacy Policy', href: '/privacy' },
    },
    error: 'Please tick both boxes to continue.',
  },
  signedInAs: 'You’re signed in as',
  enterDetails: 'Enter a few details for this account or',
  changeAccount: 'use a different account',
  fields: {
    fullName: {
      label: 'Full name',
      placeholder: 'Your full name',
      error: 'Please add your full name.',
    },
    dateOfBirth: { label: 'Date of birth', error: 'Please add your date of birth.' },
    sex: {
      label: 'Sex',
      placeholder: 'Select',
      error: 'Please choose an option.',
      options: [
        { value: 'female', label: 'Female' },
        { value: 'male', label: 'Male' },
        { value: 'other', label: 'Another option' },
        { value: 'prefer-not', label: 'Prefer not to say' },
      ],
    },
    phone: {
      label: 'Phone number',
      placeholder: '82 000 0000',
      codeLabel: 'Country code',
      defaultCode: '+27',
      codes: [
        { code: '+27', label: 'ZA +27' },
        { code: '+44', label: 'UK +44' },
        { code: '+1', label: 'US +1' },
        { code: '+353', label: 'IE +353' },
        { code: '+61', label: 'AU +61' },
        { code: '+64', label: 'NZ +64' },
        { code: '+971', label: 'AE +971' },
        { code: '+91', label: 'IN +91' },
        { code: '+49', label: 'DE +49' },
        { code: '+31', label: 'NL +31' },
      ],
    },
    heightCm: { label: 'Height', unit: 'cm', placeholder: '170' },
    weightKg: { label: 'Weight', unit: 'kg', placeholder: '70' },
    conditions: {
      label: 'Health conditions',
      hint: 'Optional. Type a condition and press Enter or comma.',
      placeholder: 'For example, hypothyroidism',
      remove: 'Remove',
    },
  },
  optional: '(optional)',
  privacyNote: 'Everything you share stays private.',
  errorSummary: 'Please check the highlighted fields.',
  submit: 'Save and continue',
  signOut: 'Sign out',
};

export const accountCopy = {
  greeting: 'Welcome back',
  help: { label: 'Help', href: '/help' },
  menu: { profile: 'Your profile', signOut: 'Sign out', openLabel: 'Open account menu' },
  loading: 'Loading your account',
  tiles: [
    { id: 'assessments', icon: 'acc-assessments', title: 'Assessments', href: '/assessment' },
    {
      id: 'consultations',
      icon: 'acc-consultations',
      title: 'Consultations',
      href: '/account/consultations',
    },
    {
      id: 'prescription',
      icon: 'acc-prescription',
      title: 'Prescriptions',
      href: '/account/prescriptions',
    },
    { id: 'orders', icon: 'acc-orders', title: 'Orders', href: '/account/orders' },
    {
      id: 'transactions',
      icon: 'acc-transactions',
      title: 'Transactions',
      href: '/account/transactions',
    },
  ] as { id: string; icon: string; title: string; href?: string }[],
  /** Areas that open once coaching starts */
  later: 'After your first call',
  upcoming: (n: number) => `(${n} upcoming)`,
  assessmentStatus: {
    notStarted: 'Not started',
    done: (percent: number) => `${percent}% done`,
    complete: 'Complete',
  },
  editTitle: 'Edit profile',
  editIntro: 'Update your personal and health details',
  edit: 'Edit profile',
  save: 'Save profile',
  cancel: 'Cancel',
  saved: 'Your profile has been saved.',
  signOut: 'Sign out',
  email: 'Email',
  none: 'None added',
  notAdded: 'Not added',
};

/** Client area: first screen after login, from the Request Coaching doc. The calendar is the embedded booking widget, never the public link. */
export const bookCopy = {
  eyebrow: 'Free 30-minute call',
  title: 'Let’s find a time to talk.',
  intro:
    'You’ve taken the first step. Now book a free discovery call with Justin to explore how Autonomic Coaching could support your health and performance.',
  pick: {
    title: 'Pick a date and time',
    sub: 'Discovery calls run on Tuesdays. Times shown in your local time zone.',
    choose: 'Choose a Tuesday',
    empty: 'Available times appear here once you choose a Tuesday.',
  },
  details: {
    title: 'Confirm your details',
    sub: 'We’ll use your account details for this booking.',
    note: 'No obligation or commitment. Your details and answers are seen only by the coaching team.',
    confirm: 'Confirm and book',
  },
  tuesdays: 'Only Tuesdays are open for discovery calls.',
  confirmed: {
    title: 'You’re booked',
    intro:
      'Here’s what happens next. We’ve sent the details and a calendar invite to your email and WhatsApp.',
    email:
      'Online video call. Find a quiet, private space, and keep any recent blood work or sleep data nearby.',
    manage: 'Manage booking',
    change: 'Change time',
  },
  nudge: {
    eyebrow: 'Before your call',
    title: 'Complete your health assessment',
    body: 'The more Justin knows before your call, the more useful it will be. Complete it any time before then. It saves as you go.',
    cta: 'Complete your health assessment',
    ctaFirst: 'Start your health assessment',
  },
  change: {
    title: 'Change your call time',
    intro: 'Your current time stays booked until you confirm a new one.',
    current: 'Current time',
    next: 'New time',
    none: 'Pick a Tuesday and a time',
    yours: 'Your time',
    keep: 'Keep current time',
    confirm: 'Move my call',
    back: 'Discovery call',
  },
  moved: {
    title: 'Your call has moved to',
    note: 'We’ve sent an updated calendar invite to your email and WhatsApp.',
  },
  cancel: {
    ask: 'Cancel your discovery call?',
    note: 'You can book a new time whenever you’re ready.',
    yes: 'Yes, cancel call',
    keep: 'Keep my booking',
    rebook: 'Book a new time',
  },
  back: 'My account',
};
