/*
 * Client area records: consultations, prescriptions, orders, transactions and help articles.
 * SAMPLE DATA for the prototype; each list is replaced by the backend's records when it exists.
 */

export type Status =
  | 'Upcoming'
  | 'Completed'
  | 'Cancelled'
  | 'Active'
  | 'Ended'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Paid'
  | 'Pending'
  | 'Refunded'
  | 'Partly charged';

export type Consultation = {
  id: string;
  title: string;
  with: string;
  date: string;
  duration: string;
  mode: string;
  status: Status;
  agenda: string[];
  summary?: string;
  nextSteps?: string[];
  bookingId: string;
  recommendation?: string;
  hasRecording?: boolean;
  timeline: { label: string; at?: string; note?: string }[];
};

export type Prescription = {
  id: string;
  title: string;
  by: string;
  issued: string;
  status: Status;
  items: { name: string; dose: string; when: string; length: string }[];
  notes: string;
  consultationId?: string;
  /** Ordering: treatment released month by month */
  order?: {
    months: number;
    month: number;
    nextFrom: string;
    product: string;
    sku: string;
    dosesPerDay: number;
    days: number;
    dosesPerPack: number;
    pricePerPack: number;
  };
};

export type Order = {
  id: string;
  placed: string;
  status: Status;
  items: { name: string; qty: number; price: number }[];
  shipping: number;
  address: string;
  tracking?: string;
  prescriptionId?: string;
  consultationId?: string;
  payment: string;
  events: { label: string; at?: string }[];
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  method: string;
  amount: number;
  status: Status;
  related?: { label: string; href: string };
  /** One plain sentence about what happened to the money */
  summary: string;
  /** How the payment moved: reserved, charged, released or refunded */
  breakdown: { label: string; sub?: string; amount: number; tone?: 'charge' | 'credit' }[];
  paidInTheEnd: number;
  got: { title: string; sub: string };
  invoice?: string;
  events: {
    kind: 'doc' | 'card' | 'booking' | 'refund';
    label: string;
    at: string;
    sub?: string;
  }[];
};

export type HelpArticle = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  body: string[];
};

export const consultations: Consultation[] = [
  {
    id: 'c-1042',
    title: 'Discovery call',
    with: 'Justin Maguire',
    date: '2026-12-08T10:00',
    duration: '30 minutes',
    mode: 'Video call',
    status: 'Upcoming',
    bookingId: '#AC-01042',
    timeline: [
      { label: 'Consultation booked', at: '2026-12-01T09:40', note: 'For Tue 8 Dec, 10:00' },
    ],
    agenda: [
      'Your current health concerns and challenges',
      'Your health, wellbeing and performance goals',
      'How Autonomic Coaching works and whether it is right for you',
    ],
  },
  {
    id: 'c-0987',
    title: 'Baseline review',
    with: 'Justin Maguire',
    date: '2026-11-12T15:30',
    duration: '60 minutes',
    mode: 'Video call',
    status: 'Completed',
    bookingId: '#AC-00987',
    recommendation: 'Prescription RX-210',
    hasRecording: true,
    timeline: [
      { label: 'Consultation booked', at: '2026-11-03T08:12', note: 'For Thu 12 Nov, 14:30' },
      { label: 'Rescheduled by you', at: '2026-11-09T18:05', note: 'Now Thu 12 Nov, 15:30' },
      { label: 'Consultation completed', at: '2026-11-12T16:31' },
      { label: 'Recommendation added', at: '2026-11-14T10:02' },
    ],
    agenda: ['Health assessment results', 'Lab work to order', 'Your first 4 weeks'],
    summary:
      'We went through your assessment system by system. Sugar handling and adrenal answers stood out, so the first month focuses on meal timing and sleep.',
    nextSteps: [
      'Book blood work through the link in your email',
      'Start the evening routine in your sleep plan',
      'Log energy at 3pm for two weeks',
    ],
  },
  {
    id: 'c-0951',
    title: 'Lifestyle coaching session',
    with: 'Justin Maguire',
    date: '2026-11-05T09:00',
    duration: '45 minutes',
    mode: 'Video call',
    status: 'Completed',
    bookingId: '#AC-00951',
    timeline: [
      { label: 'Consultation booked', at: '2026-10-29T11:20', note: 'For Thu 5 Nov, 09:00' },
      { label: 'Consultation completed', at: '2026-11-05T09:47' },
    ],
    agenda: ['Morning routine', 'Training load this week'],
    summary:
      'Good progress on morning light. Training stays at three sessions while sleep settles.',
    nextSteps: ['Keep three training sessions a week', 'Add a 10-minute walk after lunch'],
  },
];

export const prescriptions: Prescription[] = [
  {
    id: 'rx-210',
    title: 'Nutrition and supplement protocol',
    by: 'Justin Maguire, reviewed by the clinical team',
    issued: '2026-11-14',
    status: 'Active',
    items: [
      { name: 'Magnesium glycinate', dose: '300 mg', when: 'Evening', length: '8 weeks' },
      { name: 'Vitamin D3', dose: '2,000 IU', when: 'Morning, with food', length: '12 weeks' },
      { name: 'Omega-3', dose: '2 g', when: 'With meals', length: '12 weeks' },
    ],
    notes:
      'Take with water. Stop and contact the team if you notice stomach upset. Bring this list to any doctor’s appointment.',
    consultationId: 'c-0987',
    order: {
      months: 3,
      month: 1,
      nextFrom: '2026-12-29',
      product: 'Magnesium glycinate, 60 capsules',
      sku: '362935',
      dosesPerDay: 2,
      days: 56,
      dosesPerPack: 30,
      pricePerPack: 34.5,
    },
  },
  {
    id: 'rx-188',
    title: 'Sleep routine plan',
    by: 'Justin Maguire',
    issued: '2026-10-30',
    status: 'Ended',
    items: [
      {
        name: 'Morning daylight',
        dose: '10 minutes',
        when: 'Within an hour of waking',
        length: '4 weeks',
      },
      { name: 'Caffeine cut-off', dose: 'None after 12pm', when: 'Daily', length: '4 weeks' },
      { name: 'Wind-down', dose: '30 minutes, no screens', when: 'Before bed', length: '4 weeks' },
    ],
    notes: 'Completed. Keep the habits that helped; we will review them on your next call.',
  },
];

export const orders: Order[] = [
  {
    id: 'ORD-3140',
    placed: '2026-12-01',
    status: 'Processing',
    items: [{ name: 'Omega-3, 120 capsules', qty: 1, price: 42 }],
    shipping: 6,
    address: '12 Harbour Road, Cape Town, 8001, South Africa',
    prescriptionId: 'rx-210',
    consultationId: 'c-0987',
    payment: 'Visa ending 4242',
    events: [
      { label: 'Prescription RX-210 linked', at: '2026-12-01T09:31' },
      { label: 'Order placed', at: '2026-12-01T09:36' },
      { label: 'Payment received', at: '2026-12-01T09:36' },
      { label: 'Being prepared' },
      { label: 'Shipped' },
      { label: 'Delivered' },
    ],
  },
  {
    id: 'ORD-3112',
    placed: '2026-11-28',
    status: 'Shipped',
    items: [
      { name: 'Vitamin D3, 90 capsules', qty: 1, price: 24 },
      { name: 'Magnesium glycinate, 60 capsules', qty: 1, price: 34.5 },
    ],
    shipping: 6,
    address: '12 Harbour Road, Cape Town, 8001, South Africa',
    tracking: 'ZA 8842 1190 5521',
    prescriptionId: 'rx-210',
    consultationId: 'c-0987',
    payment: 'Visa ending 4242',
    events: [
      { label: 'Prescription RX-210 linked', at: '2026-11-28T08:02' },
      { label: 'Order placed', at: '2026-11-28T08:10' },
      { label: 'Payment received', at: '2026-11-28T08:10' },
      { label: 'Being prepared', at: '2026-11-28T15:44' },
      { label: 'Shipped', at: '2026-11-29T10:20' },
      { label: 'Delivered' },
    ],
  },
  {
    id: 'ORD-3081',
    placed: '2026-11-15',
    status: 'Delivered',
    items: [{ name: 'At-home blood test kit', qty: 1, price: 90 }],
    shipping: 6,
    address: '12 Harbour Road, Cape Town, 8001, South Africa',
    tracking: 'ZA 8842 0937 1044',
    payment: 'Visa ending 4242',
    events: [
      { label: 'Order placed', at: '2026-11-15T12:00' },
      { label: 'Payment received', at: '2026-11-15T12:00' },
      { label: 'Being prepared', at: '2026-11-15T16:30' },
      { label: 'Shipped', at: '2026-11-16T09:10' },
      { label: 'Delivered', at: '2026-11-18T13:25' },
    ],
  },
];

export const transactions: Transaction[] = [
  {
    id: 'TXN-9022',
    date: '2026-11-30T09:00',
    description: 'Follow-up consultation',
    method: 'Visa ending 4242',
    amount: 120,
    status: 'Partly charged',
    summary:
      'We reserved USD 120.00 on your card, charged USD 72.00 (missed-appointment fee, 60%) and released USD 48.00 back to your card.',
    breakdown: [
      { label: 'Reserved on your card', sub: 'Visa ending 4242', amount: 120 },
      { label: 'Charged', sub: 'Missed-appointment fee (60%)', amount: 72, tone: 'charge' },
      { label: 'Released to your card', amount: 48, tone: 'credit' },
    ],
    paidInTheEnd: 72,
    got: { title: 'Follow-up booking', sub: 'Booked for 1 Dec 2026, missed' },
    invoice: 'INV-004447',
    related: { label: 'Consultations', href: '/account/consultations' },
    events: [
      { kind: 'doc', label: 'Transaction TXN-9022 created', at: '2026-11-30T09:00' },
      {
        kind: 'card',
        label: 'USD 120.00 reserved on your card',
        sub: 'Visa ending 4242',
        at: '2026-11-30T09:05',
      },
      { kind: 'booking', label: 'Follow-up booked for 1 Dec 2026', at: '2026-11-30T09:06' },
      {
        kind: 'card',
        label: 'USD 72.00 charged: missed-appointment fee (60%)',
        sub: 'Visa ending 4242',
        at: '2026-12-01T18:11',
      },
      {
        kind: 'refund',
        label: 'USD 48.00 released back to your card',
        sub: 'You weren’t charged this amount. Your bank may take a few days to show it.',
        at: '2026-12-01T18:11',
      },
      { kind: 'doc', label: 'Invoice INV-004447 issued', at: '2026-12-01T18:12' },
    ],
  },
  {
    id: 'TXN-9020',
    date: '2026-11-29T11:20',
    description: 'Refund, damaged item',
    method: 'Visa ending 4242',
    amount: -18,
    status: 'Refunded',
    summary: 'We refunded USD 18.00 to your card for an item that arrived damaged.',
    breakdown: [
      { label: 'Refunded to your card', sub: 'Visa ending 4242', amount: 18, tone: 'credit' },
    ],
    paidInTheEnd: -18,
    got: { title: 'Refund for Order ORD-3112', sub: 'Magnesium glycinate, 60 capsules' },
    related: { label: 'Order ORD-3112', href: '/account/orders/ORD-3112' },
    events: [
      { kind: 'doc', label: 'Refund requested', at: '2026-11-29T10:02' },
      {
        kind: 'refund',
        label: 'USD 18.00 refunded to your card',
        sub: 'Card refunds usually take 5 to 10 working days.',
        at: '2026-11-29T11:20',
      },
    ],
  },
  {
    id: 'TXN-9019',
    date: '2026-11-28T08:10',
    description: 'Order ORD-3112',
    method: 'Visa ending 4242',
    amount: 64.5,
    status: 'Paid',
    summary: 'We charged USD 64.50 to your card for Order ORD-3112.',
    breakdown: [
      { label: 'Charged to your card', sub: 'Visa ending 4242', amount: 64.5, tone: 'charge' },
    ],
    paidInTheEnd: 64.5,
    got: { title: 'Order ORD-3112', sub: 'Vitamin D3 and Magnesium glycinate' },
    invoice: 'INV-004401',
    related: { label: 'Order ORD-3112', href: '/account/orders/ORD-3112' },
    events: [
      { kind: 'doc', label: 'Transaction TXN-9019 created', at: '2026-11-28T08:09' },
      {
        kind: 'card',
        label: 'USD 64.50 charged to your card',
        sub: 'Visa ending 4242',
        at: '2026-11-28T08:10',
      },
      { kind: 'doc', label: 'Invoice INV-004401 issued', at: '2026-11-28T08:11' },
    ],
  },
  {
    id: 'TXN-9011',
    date: '2026-11-15T12:00',
    description: 'Order ORD-3081',
    method: 'Visa ending 4242',
    amount: 96,
    status: 'Paid',
    summary: 'We charged USD 96.00 to your card for Order ORD-3081.',
    breakdown: [
      { label: 'Charged to your card', sub: 'Visa ending 4242', amount: 96, tone: 'charge' },
    ],
    paidInTheEnd: 96,
    got: { title: 'Order ORD-3081', sub: 'At-home blood test kit' },
    invoice: 'INV-004355',
    related: { label: 'Order ORD-3081', href: '/account/orders/ORD-3081' },
    events: [
      {
        kind: 'card',
        label: 'USD 96.00 charged to your card',
        sub: 'Visa ending 4242',
        at: '2026-11-15T12:00',
      },
      { kind: 'doc', label: 'Invoice INV-004355 issued', at: '2026-11-15T12:01' },
    ],
  },
  {
    id: 'TXN-9004',
    date: '2026-11-10T10:00',
    description: 'Coaching fee, 6 months',
    method: 'Bank transfer',
    amount: 11111.11,
    status: 'Paid',
    summary: 'We received USD 11,111.11 by bank transfer for your 6-month coaching plan.',
    breakdown: [{ label: 'Bank transfer received', amount: 11111.11, tone: 'charge' }],
    paidInTheEnd: 11111.11,
    got: { title: 'Coaching plan, 6 months', sub: 'Starts with your baseline review' },
    invoice: 'INV-004310',
    events: [
      { kind: 'doc', label: 'Quotation accepted', at: '2026-11-08T16:40' },
      { kind: 'card', label: 'USD 11,111.11 received by bank transfer', at: '2026-11-10T10:00' },
      { kind: 'doc', label: 'Invoice INV-004310 issued', at: '2026-11-10T10:02' },
    ],
  },
];

export const helpArticles: HelpArticle[] = [
  {
    slug: 'how-coaching-works',
    category: 'Getting started',
    title: 'How coaching works, step by step',
    summary: 'From your request to your first month of coaching.',
    body: [
      'After you request coaching, you book a free 30-minute discovery call with Justin. Calls run on Tuesdays.',
      'Before the call, complete your health assessment. It helps Justin understand where you are, so the call starts from there.',
      'If you both agree coaching is right, you choose a plan and start with a baseline review.',
    ],
  },
  {
    slug: 'assessment-saving',
    category: 'Your assessment',
    title: 'Does the assessment save my answers?',
    summary: 'Yes. Pause any time and pick up where you left off.',
    body: [
      'Every answer is saved as you go. Use Save Draft & Exit to leave, and the assessment reopens at the same question.',
      'You can change an earlier answer at any time with the back arrow or Jump to Question.',
    ],
  },
  {
    slug: 'assessment-paused',
    category: 'Your assessment',
    title: 'Why did my assessment pause?',
    summary: 'Some answers mean it is safer to stop and speak to a doctor first.',
    body: [
      'If you tell us about a current infection, a healing injury, specialist mental-health care or urgent symptoms, the assessment pauses for your safety.',
      'Contact your doctor or healthcare provider. If you answered by mistake, open the assessment and choose “I answered this by mistake”.',
    ],
  },
  {
    slug: 'reschedule-call',
    category: 'Consultations',
    title: 'How do I reschedule a call?',
    summary: 'Use the link in your booking email, or write to the team.',
    body: [
      'Your booking confirmation email has a link to change the time. Please reschedule at least 24 hours before your call.',
      'If the time no longer works at short notice, write to the team and we will help.',
    ],
  },
  {
    slug: 'orders-delivery',
    category: 'Orders and payments',
    title: 'When will my order arrive?',
    summary: 'Most orders arrive within 3 to 5 working days.',
    body: [
      'Orders are packed within one working day. You get a tracking number by email once your order ships.',
      'Open the order in your account to see its status and tracking number at any time.',
    ],
  },
  {
    slug: 'data-privacy',
    category: 'Privacy',
    title: 'Who can see my health information?',
    summary: 'Only your coaching team, under the Privacy Policy.',
    body: [
      'Your answers and records are confidential and seen only by the coaching team working with you.',
      'You can ask for a copy of your information, or for it to be deleted, by writing to the team.',
    ],
  },
];

export const portalCopy = {
  back: { label: 'My account', href: '/account' },
  consultations: {
    title: 'Consultations',
    intro: 'Your calls with Justin, upcoming and past.',
    cols: ['Consultation', 'Date', 'Duration', 'Status'],
    agenda: 'What we’ll cover',
    summary: 'Summary',
    nextSteps: 'Your next steps',
    join: 'Join call',
    joinSoon: 'The join link opens 10 minutes before the call.',
    reschedule: 'Reschedule',
  },
  prescriptions: {
    title: 'Prescriptions',
    intro: 'Plans and supplements recommended for you.',
    cols: ['Plan', 'Issued', 'Items', 'Status'],
    itemCols: ['Item', 'Dose', 'When', 'For'],
    notes: 'Notes',
  },
  orders: {
    title: 'Orders',
    intro: 'Supplements and test kits you have ordered.',
    cols: ['Order', 'Placed', 'Total', 'Status'],
    itemCols: ['Item', 'Qty', 'Price'],
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    total: 'Total',
    address: 'Delivery address',
    tracking: 'Tracking number',
  },
  transactions: {
    title: 'Transactions',
    intro: 'Payments and refunds on your account.',
    cols: ['Transaction', 'Date', 'Amount', 'Status'],
    method: 'Paid with',
    related: 'Related',
    receipt: 'Download receipt',
    statuses: [
      [
        'Awaiting payment',
        'The transaction was created but hasn’t been paid yet. You can try paying again from this page.',
      ],
      [
        'Processing',
        'Your bank is still confirming the payment. This usually takes a few minutes.',
      ],
      ['Payment failed', 'The payment didn’t go through, so you weren’t charged.'],
      ['Paid', 'We’ve received your payment. Your invoice is ready or on its way.'],
      [
        'Card held',
        'The amount is reserved on your card but not charged. Your bank shows it as pending. We charge it after your appointment, or release it if you cancel in time.',
      ],
      [
        'Partly charged',
        'Part of the amount reserved on your card was charged and the rest released, for example after a late cancellation fee or a missed appointment. What happened shows why.',
      ],
      [
        'Released',
        'The amount reserved on your card was released in full, so you weren’t charged. Your bank may take a few days to remove the pending amount.',
      ],
      [
        'Refund in progress',
        'We’ve started your refund. Card refunds usually take 5 to 10 working days.',
      ],
      [
        'Partly refunded',
        'Part of what you paid has come back to you, for example after a cancellation fee or a deduction.',
      ],
      ['Refunded', 'Everything you paid has come back to your card.'],
      [
        'Under review',
        'Your bank has asked about this payment. We’ll email you once it’s settled.',
      ],
      [
        'Expired',
        'The transaction wasn’t paid in time, so it closed. Nothing was charged. Start again whenever you’re ready.',
      ],
      [
        'Cancelled',
        'The transaction was cancelled before anything was charged, or after everything was given back. There’s nothing more to pay.',
      ],
    ] as [string, string][],
  },
  help: {
    title: 'Help center',
    intro: 'Answers to common questions about coaching, your assessment and your account.',
    search: 'Search help articles',
    empty: 'No articles match that search.',
    contactTitle: 'Still need help?',
    contactBody: 'Write to the coaching team and we will get back to you within one working day.',
    contact: 'Write to the team',
    related: 'Related articles',
  },
  labels: { reference: 'Reference', date: 'Date', with: 'With', mode: 'Format', status: 'Status' },
  view: 'View',
};

export const money = (n: number) =>
  `${n < 0 ? '−' : ''}USD ${Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const dayTime = (iso: string) =>
  new Date(iso).toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
