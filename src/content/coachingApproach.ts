import type { Lens } from '@/components/patterns/ThreeLenses';

/** Copy shared by Home, How It Works and About: the three lenses and the three stages */
export const lenses: Lens[] = [
  {
    icon: 'i-heartbeat',
    title: 'Your body',
    tag: 'Pathophysiology',
    body: 'How it produces, regulates and recovers energy.',
  },
  {
    icon: 'i-brain',
    title: 'Your mind',
    tag: 'Biopsychosocial',
    body: 'Your stress load, beliefs, workload and relationships.',
  },
  {
    icon: 'i-globe-hemisphere-west',
    title: 'Your life',
    tag: 'Ecological',
    body: 'What shifts around you, such as travel, time zones, seasons and business cycles.',
  },
];

export const stages = [
  {
    title: 'Calm',
    body: 'First, we settle the stress response and steady your daily rhythm of sleep, meals, movement and light.',
  },
  {
    title: 'Repair',
    body: 'Then we give your body what it needs to repair, and with our collaborating doctor, address the specific drivers behind how you feel. Every medical decision sits with the doctor.',
  },
  {
    title: 'Resilience',
    body: 'Finally, we rebuild your capacity and your confidence to manage your health on your own, so progress can hold through travel, deadlines and demanding quarters.',
  },
];

export const stageNote =
  'Each stage is reviewed every two weeks in your biopsychosocial review, so the pace follows how your body responds.';

export const setback = {
  title: 'Setbacks are part of the plan',
  body: 'As energy returns, it’s tempting to do too much, too soon. We plan for this. If sleep, calm or digestion slip, we step back, steady the foundations and update your plan, then rebuild.',
};

export const stressIntro = {
  eyebrow: 'Why the order matters',
  title: 'Why we start by supporting your stress response',
  lede: 'When stress and recovery are out of balance, even a well-designed health plan can be difficult to sustain. We work progressively, adapting each stage to your needs and response.',
};
