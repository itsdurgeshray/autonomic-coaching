import type { Criticality } from '@/lib/assessment/report';

/** Wellness report after the questionnaires. Educational only, never a diagnosis. */
export const reportCopy = {
  title: 'Your wellness report',
  intro:
    'Review the detailed breakdown of each health dimension below for your coach’s next steps and recommendations.',
  back: { label: 'My account', href: '/account' },
  /** Body-system category shown above each system, as in the report design */
  groups: {
    diet: 'Nutrition',
    digest: 'Digestive',
    gut: 'Digestive',
    nutrients: 'Nutrition',
    sugar: 'Metabolic',
    adrenal: 'Stress axis',
    glands: 'Endocrine',
    systems: 'Circulation and immunity',
  } as Record<string, string>,
  overall: 'Overall score',
  outOf: '/100',
  band: {
    high: 'Significant imbalance',
    moderate: 'Moderate imbalance',
    low: 'Low imbalance',
  } satisfies Record<Criticality, string>,
  priorities: 'Where to focus first',
  priority: {
    high: 'High priority',
    moderate: 'Medium priority',
    low: 'Low priority',
  } satisfies Record<Criticality, string>,
  meansTitle: 'Assessment summary',
  means: {
    high: 'Your answers point to strain across several systems. The good news: these patterns are measurable and traceable, which gives your coaching a clear place to start.',
    moderate:
      'Your body is showing signs of imbalance in some systems. The good news: these patterns are measurable and traceable, so you and Justin can work on them step by step.',
    low: 'Most systems look well supported. Your report still shows where small changes could help you stay sharp and age well.',
  } satisfies Record<Criticality, string>,
  book: 'Book discovery call',
  print: 'View report',
  disclaimer:
    'For educational purposes only. This assessment does not replace medical tests or a professional medical evaluation.',
  table: {
    system: 'System',
    level: 'Level',
    score: 'Score',
    criticality: 'Criticality',
    details: 'View detail',
    view: 'View details',
    hide: 'Hide details',
    item: 'Assessed items',
    response: 'Submitted responses',
    burden: 'Burden index',
    none: 'No answers in this section yet.',
  },
  criticality: { high: 'High', moderate: 'Moderate', low: 'Low' } satisfies Record<
    Criticality,
    string
  >,
  journey: {
    eyebrow: 'Journey complete',
    title: 'Your butterfly has emerged',
    body: 'Thank you for taking the time. Every answer helps your coach see the full picture.',
  },
  disclaimer_modal: {
    title: 'Important disclaimer',
    body: [
      'This assessment is for educational and informational purposes only. It is not a medical diagnosis, medical advice, or a substitute for a consultation with a qualified healthcare professional.',
      'The results are based only on the information you provided and may not reflect your actual health. Do not use them to self-diagnose, delay medical care, or make decisions about treatment or medication.',
      'If you have symptoms or concerns, please speak to a qualified doctor. If you need urgent help, contact your local emergency services.',
    ],
    agree: 'I understand',
    decline: 'Not now, take me back',
  },
  incomplete: {
    title: 'Your report is waiting for your answers',
    body: 'Finish the health assessment and your report appears here, system by system.',
    cta: 'Continue the assessment',
  },
};
