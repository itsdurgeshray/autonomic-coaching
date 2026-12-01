/*
 * Copy for the safety pause. The Medical history questions themselves are
 * chapter 1 of the gamified assessment (content/assessment.ts); safety answers there stop the assessment.
 */
import type { ImageAsset } from '@/types/content';

export type PauseId = 'infection' | 'fracture' | 'mental' | 'crisis' | 'acute';

const media: ImageAsset = {
  src: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1200&h=1500&fit=crop&q=80&auto=format',
  alt: 'A person sitting at the end of a wooden pier on a still mountain lake',
  width: 1200,
  height: 1500,
};

export const medicalHistory = {
  media,
  caption: 'Your answers stay private and are read only by your coach.',
  /** Shown when a safety answer stops the assessment */
  paused: {
    eyebrow: 'Assessment paused',
    title: 'We need to stop here',
    change: 'I answered this by mistake',
    advice: 'Please contact your doctor or healthcare provider.',
    call: (n: string) => `Call ${n}`,
    callLine: (country?: string) =>
      country
        ? `Emergency services in ${country}, day and night`
        : 'Emergency services, day and night',
    crisisLine: 'If you can, tell someone you trust how you are feeling.',
    notified: 'Our team has been notified.',
    account: 'Back to my account',
    reasons: {
      infection: {
        label: 'A current infection',
        line: 'You mentioned you have an infection right now. Your answers will give a truer picture once it has cleared.',
        isUrgent: false,
      },
      fracture: {
        label: 'A healing injury or operation',
        line: 'You mentioned you are recovering from a broken bone or an operation. Your answers will give a truer picture once you have healed.',
        isUrgent: false,
      },
      mental: {
        label: 'Specialist mental-health care',
        line: 'You mentioned you are under specialist care for your mental health. Your specialist is the right person to guide what comes next.',
        isUrgent: false,
      },
      crisis: {
        label: 'Thoughts of harming yourself',
        line: 'You told us you have had thoughts of harming yourself. You deserve support right now, and you do not have to face this alone.',
        isUrgent: true,
      },
      acute: {
        label: 'Chest pain, breathlessness or fainting',
        line: 'You mentioned chest pain, severe breathlessness or fainting in the last week. These need checking by a doctor today.',
        isUrgent: true,
      },
    } satisfies Record<PauseId, { label: string; line: string; isUrgent: boolean }>,
  },
};
