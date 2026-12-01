/*
 * Nutritional Assessment Questionnaire in the gamified engine from itsdurgeshray/aw-questionnaire.
 * Chapter 1 is the Medical history, with safety questions that pause the assessment. The Nutritional Assessment's
 * sections then sit in 8 chapters; there are 9 in all, one life stage each. Each section is a quick round of sample questions.
 * Cue cards are kept from the original build. Text in {label|key} braces is a tappable term that opens its cue card.
 */

import type { PauseId } from '@/content/medicalHistory';

export type QuestionKind = 'single' | 'multi' | 'freq' | 'quick' | 'text';

export type AssessmentQuestion = {
  section: string;
  /** Questionnaire section inside the chapter, for example "Section 3 · Small intestine" */
  part?: string;
  title: string;
  kind: QuestionKind;
  options?: string[];
  help?: string;
  isOptional?: boolean;
  /** Answers that stop the assessment for safety, by option index */
  pause?: Record<number, PauseId>;
  /** Quick rounds: several short questions answered on one screen */
  rows?: string[];
  legend?: [string, string][];
  allIndex?: number;
  allLabel?: string;
};

export type AssessmentSection = {
  id: string;
  name: string;
  icon: string;
  insight: string;
  why: string;
};

export const ASSESSMENT_TITLE = 'Nutritional Assessment Questionnaire';
export const ASSESSMENT_SHORT_TITLE = 'Nutritional Assessment';

export const SECTIONS: AssessmentSection[] = [
  {
    id: 'medical',
    name: 'Medical History',
    icon: 'clipboard',
    insight: 'Clinical history',
    why: 'Your history and medicines help your coach read every other answer safely and in context.',
  },
  {
    id: 'diet',
    name: 'Diet & Lifestyle',
    icon: 'utensils',
    insight: 'Diet and lifestyle',
    why: 'What you eat and drink, how you move and how hard you work are the base every other answer is read against.',
  },
  {
    id: 'digest',
    name: 'Upper Digestion',
    icon: 'activity',
    insight: 'Upper digestion',
    why: 'Digestion starts in the stomach, liver and gallbladder. Symptoms here shape how well you absorb food.',
  },
  {
    id: 'gut',
    name: 'Gut Health',
    icon: 'droplet',
    insight: 'Gut health',
    why: 'Your small and large intestine absorb nutrients and host most of your immune system.',
  },
  {
    id: 'nutrients',
    name: 'Nutrient Needs',
    icon: 'zap',
    insight: 'Nutrient needs',
    why: 'Minerals, fats and vitamins work together. Small signs can point to what your body is short of.',
  },
  {
    id: 'sugar',
    name: 'Sugar Handling',
    icon: 'smile',
    insight: 'Blood sugar balance',
    why: 'How you handle sugar affects energy, mood, sleep and cravings through the day.',
  },
  {
    id: 'adrenal',
    name: 'Adrenal',
    icon: 'moon',
    insight: 'Stress response',
    why: 'Your adrenal glands set your stress response, sleep rhythm and morning energy.',
  },
  {
    id: 'glands',
    name: 'Pituitary & Thyroid',
    icon: 'activity',
    insight: 'Hormone glands',
    why: 'The pituitary and thyroid set the pace for metabolism, temperature and mood.',
  },
  {
    id: 'systems',
    name: 'Heart, Kidneys & Immunity',
    icon: 'clipboard',
    insight: 'Body systems',
    why: 'Breathing, circulation, kidneys and immunity round out the full picture.',
  },
];

export const SHORT_NAMES: Record<string, string> = {
  medical: 'Medical',
  diet: 'Diet',
  digest: 'Digestion',
  gut: 'Gut',
  nutrients: 'Nutrients',
  sugar: 'Sugar',
  adrenal: 'Adrenal',
  glands: 'Glands',
  systems: 'Systems',
};

export const FREQ: [string, string][] = [
  ['Never', 'Not at all'],
  ['Rarely', 'Once a month or less'],
  ['Sometimes', 'A few times a month'],
  ['Often', 'Most weeks'],
  ['Always', 'Every day or nearly every day'],
];

export const CUES: Record<string, [string, string]> = {
  'energy crash': [
    'A sudden drop in energy, often a few hours after eating, that can leave you sleepy, foggy or craving sugar.',
    'It can point to how well your body is managing blood sugar through the day.',
  ],
  'brain fog': [
    'Feeling mentally slow or cloudy, forgetting words, losing your train of thought or struggling to concentrate.',
    'It is common with thyroid changes, poor sleep and hormonal shifts in midlife.',
  ],
  'tired but wired': [
    'Feeling exhausted, yet your mind feels alert or restless when you try to rest or sleep.',
    'This pattern can suggest your stress hormones are active at the wrong time of day.',
  ],
  'circadian rhythm': [
    'Your body’s internal 24-hour clock. It tells you when to feel alert and when to feel sleepy.',
    'Regular timing of light, meals and sleep keeps this clock, and many hormones, on track.',
  ],
  'sleep apnoea': [
    'A condition where breathing repeatedly stops and starts during sleep, often with loud snoring.',
    'It is under-diagnosed, affects energy and blood pressure, and is very treatable.',
  ],
  'night sweats': [
    'Episodes of heavy sweating during sleep that can soak your nightclothes or bedding.',
    'They are often linked to hormonal changes, but can have other causes worth reviewing.',
  ],
  'processed foods': [
    'Foods made in a factory with added sugar, salt, fat or preservatives, such as ready meals, crisps, sweets and many breakfast cereals.',
    'These can affect blood sugar and inflammation more than whole foods.',
  ],
  'blood sugar dip': [
    'When the level of sugar (glucose) in your blood falls lower than your body likes, often between meals.',
    'Shakiness or irritability when hungry can be an early sign of blood sugar imbalance.',
  ],
  bloating: [
    'A feeling of fullness, tightness or swelling in your stomach, sometimes with visible swelling.',
    'Frequent bloating can signal digestive or hormonal factors worth exploring.',
  ],
  reflux: [
    'When stomach acid flows back up into your food pipe, causing a burning feeling in the chest or a sour taste.',
    'It can affect sleep, nutrient absorption and comfort after meals.',
  ],
  palpitations: [
    'Being suddenly aware of your heartbeat, it may feel fast, pounding, fluttering or irregular.',
    'They can be linked to stress, caffeine or thyroid activity. Seek urgent care if you also feel faint or have chest pain.',
  ],
  cortisol: [
    'Your main stress hormone, made by your adrenal glands. It helps you wake up, respond to pressure and control inflammation.',
    'Too much or too little at the wrong times can affect sleep, weight, mood and energy.',
  ],
  'adrenal glands': [
    'Two small glands that sit on top of your kidneys. They make hormones such as cortisol and adrenaline.',
    'They help regulate blood pressure, salt balance and your response to stress.',
  ],
  libido: [
    'Your sex drive, or interest in sexual activity.',
    'Changes are common with age and hormonal shifts. Your answer is confidential and helps your doctor.',
  ],
  'hot flushes': [
    'A sudden feeling of heat in your face, neck or chest, often with redness and sweating.',
    'They are most often linked to changing hormone levels during midlife.',
  ],
  'cold intolerance': [
    'Feeling cold when others are comfortable, especially in your hands and feet.',
    'It can be a sign that your thyroid is working more slowly.',
  ],
  thyroid: [
    'A butterfly-shaped gland at the front of your neck. It controls how quickly your body uses energy, your metabolism.',
    'An underactive or overactive thyroid can affect weight, mood, energy and temperature.',
  ],
  perimenopause: [
    'The years leading up to menopause, when hormone levels begin to fluctuate. It often starts in your 40s.',
    'Symptoms can include irregular periods, hot flushes, poor sleep and mood changes.',
  ],
  andropause: [
    'A gradual fall in testosterone levels in men, usually from around the age of 40.',
    'It can affect energy, strength, mood and sexual health.',
  ],
  'hormone therapy': [
    'Treatment that replaces or balances hormones, such as HRT, testosterone or thyroid medication.',
    'Knowing what you already take helps your doctor plan safely.',
  ],
  HbA1c: [
    'A blood test that shows your average blood sugar level over the past two to three months.',
    'It is commonly used to check for prediabetes and diabetes.',
  ],
  'waist measurement': [
    'The distance around your middle, measured at the level of your belly button.',
    'Fat stored around the waist is more closely linked to metabolic risk than overall weight.',
  ],
  'insulin resistance': [
    'When your body’s cells respond less well to insulin, the hormone that moves sugar from your blood into your cells.',
    'It can develop for years before blood tests look abnormal, and often improves with the right support.',
  ],
  'resistance training': [
    'Exercise that makes your muscles work against a weight or force, such as weights, bands, or body-weight moves like squats.',
    'It protects muscle, bone and blood sugar control as you age.',
  ],
  'autoimmune condition': [
    'A condition where the immune system mistakenly attacks the body’s own tissues, for example Hashimoto’s, rheumatoid arthritis or coeliac disease.',
    'Several autoimmune conditions affect hormone glands directly.',
  ],
  endocrine: [
    'The system of glands that make hormones, including your thyroid, adrenal and pituitary glands, pancreas and ovaries or testes.',
    'Endocrine conditions often run in families.',
  ],
};

/* Answer scales from the Nutritional Assessment Questionnaire; the second line of each is its tooltip */
const CONSUME: [string, string][] = [
  ['None', 'Do not consume or use'],
  ['2 to 3 times monthly', 'Consume or use 2 to 3 times monthly'],
  ['Weekly', 'Consume or use weekly'],
  ['Daily', 'Consume or use daily'],
];
const SYMPTOM: [string, string][] = [
  ['None', 'No, symptom does not occur'],
  ['Mild', 'Minor or mild symptom, rarely occurs (monthly)'],
  ['Moderate', 'Moderate symptom, occurs occasionally (weekly)'],
  ['Severe', 'Severe symptom, occurs frequently (daily)'],
];
const MEDICINE: [string, string][] = [
  ['No', 'Not taken in the last month'],
  ['Yes', 'Taking now or taken in the last month'],
];

export const QUESTIONS: AssessmentQuestion[] = [
  {
    section: 'medical',
    part: 'Health background',
    title: 'How would you describe your health right now?',
    kind: 'single',
    options: ['Good', 'Fair', 'Poor', 'Very poor'],
  },
  {
    section: 'medical',
    part: 'Health background',
    title: 'Have you been diagnosed with any of these?',
    kind: 'multi',
    help: 'Choose all that apply.',
    options: [
      'A thyroid condition',
      'Diabetes or prediabetes',
      'High blood pressure',
      'A heart condition',
      'An autoimmune condition',
      'A digestive condition, such as IBS or IBD',
      'Cancer, now or in the past',
      'None of these',
    ],
  },
  {
    section: 'medical',
    part: 'Health background',
    title: 'Have you had an operation or a hospital stay in the last two years?',
    kind: 'single',
    options: ['No', 'Yes'],
  },
  {
    section: 'medical',
    part: 'Health background',
    title: 'Are you allergic to any medicines or foods?',
    kind: 'single',
    options: ['No', 'Yes, a mild reaction', 'Yes, a severe reaction such as anaphylaxis'],
  },
  {
    section: 'medical',
    part: 'Medicines',
    title: 'A few quick ones',
    kind: 'quick',
    help: 'Medicines you take now or have taken in the last month.',
    rows: [
      'Antacids',
      'Antibiotics',
      'Antidepressants',
      'Aspirin/Ibuprofen',
      'Birth control pills/implant contraceptives',
    ],
    legend: MEDICINE,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'Do you have an infection right now?',
    kind: 'single',
    help: 'For example a fever, flu, or a chest, urine or skin infection.',
    options: ['No', 'Yes'],
    pause: { 1: 'infection' },
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'Are you recovering from a broken bone or an operation in the last six weeks?',
    kind: 'single',
    options: ['No', 'Yes'],
    pause: { 1: 'fracture' },
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'Are you under specialist care for a mental-health condition right now?',
    kind: 'single',
    options: ['No', 'Yes'],
    pause: { 1: 'mental' },
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'In the last two weeks, have you had thoughts of harming yourself?',
    kind: 'single',
    help: 'This includes thinking you would be better off dead.',
    options: ['No', 'Yes'],
    pause: { 1: 'crisis' },
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'In the last week, have you had chest pain, severe breathlessness or fainting?',
    kind: 'single',
    options: ['No', 'Yes'],
    pause: { 1: 'acute' },
  },
  {
    section: 'medical',
    part: 'Safety',
    title: 'Are you pregnant or breastfeeding?',
    kind: 'single',
    options: ['No', 'Yes', 'Does not apply to me'],
  },
  {
    section: 'diet',
    part: 'Diet',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Alcohol',
      'Artificial sweeteners',
      'Candy, desserts, refined sugar',
      'Carbonated beverages',
      'Caffeinated beverages',
      'Fast foods',
    ],
    legend: CONSUME,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'diet',
    part: 'Lifestyle',
    title: 'How often do you exercise?',
    kind: 'single',
    options: [
      '2 or more times a week',
      '1 time a week',
      '1 or 2 times a month',
      'Never, or less than once a month',
    ],
  },
  {
    section: 'diet',
    part: 'Lifestyle',
    title: 'Do you work over 60 hours a week?',
    kind: 'single',
    options: ['Never', 'Occasionally', 'Usually', 'Always'],
  },
  {
    section: 'digest',
    part: 'Section 1 · Upper digestion',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Heartburn or acid reflux',
      'Bloating within one hour after eating',
      'Bad breath (halitosis)',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'digest',
    part: 'Section 2 · Liver and gallbladder',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Pain between shoulder blades',
      'Stomach upset by greasy foods',
      'Greasy or shiny stools',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'gut',
    part: 'Section 3 · Small intestine',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Food allergies',
      'Abdominal bloating 1 to 2 hours after eating',
      'Pulse speeds after eating',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'gut',
    part: 'Section 4 · Large intestine',
    title: 'A few quick ones',
    kind: 'quick',
    rows: ['Coated tongue', 'Feel worse in moldy or musty place'],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'nutrients',
    part: 'Section 5 · Mineral needs',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Bone loss (reduced density on bone scan)',
      'Calf, foot or toe cramps at rest',
      'Cold sores, fever blisters or herpes lesions',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'nutrients',
    part: 'Section 6 · Essential fatty acids',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Crave fatty or greasy foods',
      'Tension headaches at base of skull',
      'Headaches when out in the hot sun',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'nutrients',
    part: 'Section 8 · Vitamin needs',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Muscles become easily fatigued',
      'Feel exhausted or sore after moderate exercise',
      'Vulnerable to insect bites',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'sugar',
    part: 'Section 7 · Sugar handling',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Awaken a few hours after falling asleep, hard to get back to sleep',
      'Crave sweets',
      'Binge or uncontrolled eating',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'adrenal',
    part: 'Section 9 · Adrenal',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Tend to be a “night person”',
      'Difficulty falling asleep',
      'Slow starter in the morning',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'glands',
    part: 'Section 10 · Pituitary',
    title: 'A few quick ones',
    kind: 'quick',
    rows: ['Increased libido', 'Splitting type headache', 'Memory failing'],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'glands',
    part: 'Section 11 · Thyroid',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Sensitive/allergic to iodine',
      'Difficulty gaining weight, even with large appetite',
      'Nervous, emotional, can’t work under pressure',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'systems',
    part: 'Section 14 · Cardiovascular',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Aware of heavy and/or irregular breathing',
      'Discomfort at high altitudes',
      '“Air hunger” or sigh frequently',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'systems',
    part: 'Section 15 · Kidney and bladder',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Pain in mid-back region',
      'Puffy around the eyes, dark circles under eyes',
      'Cloudy, bloody or darkened urine',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
  {
    section: 'systems',
    part: 'Section 16 · Immune system',
    title: 'A few quick ones',
    kind: 'quick',
    rows: [
      'Runny or drippy nose',
      'Catch colds at the beginning of winter',
      'Mucus producing cough',
    ],
    legend: SYMPTOM,
    allIndex: 0,
    allLabel: 'None of these',
  },
];

export const STAGES = [
  { name: 'Egg', line: 'Every transformation starts small.' },
  { name: 'Hatchling', line: 'You’ve broken through the shell.' },
  { name: 'Caterpillar', line: 'Steady progress, one answer at a time.' },
  { name: 'Growing Caterpillar', line: 'Your picture is filling out nicely.' },
  { name: 'Spinning', line: 'Almost halfway. Keep going.' },
  { name: 'Chrysalis', line: 'The quiet work happens here.' },
  { name: 'Transforming', line: 'Real change is underway.' },
  { name: 'Emerging', line: 'Nearly ready to break out.' },
  { name: 'Wings Unfolding', line: 'One final section to go.' },
  { name: 'Butterfly', line: 'Your full picture is complete.' },
];

/* Section accents for pills, halos and badges, kept inside the Autonomic palette (greens, purples, teals) */
export type SectionTheme = { id: string; accent: string; light: string; deep: string };
export const THEMES: SectionTheme[] = [
  { id: 'history', accent: '#0e7a52', light: '#edfcf7', deep: '#06352c' },
  { id: 'diet', accent: '#169d69', light: '#e3f8ee', deep: '#0d7a50' },
  { id: 'energy', accent: '#0e9aa7', light: '#e3f6f8', deep: '#08707a' },
  { id: 'stress', accent: '#0abfa3', light: '#dcf8f3', deep: '#04705f' },
  { id: 'hormone', accent: '#3fb68b', light: '#e4f6ee', deep: '#0e7a52' },
  { id: 'metab', accent: '#6236a0', light: '#f1ebfa', deep: '#45246c' },
  { id: 'sleep', accent: '#8a6bc0', light: '#efe9f9', deep: '#4a2d73' },
  { id: 'about', accent: '#a58bc9', light: '#f1ebf9', deep: '#5e3f8c' },
  { id: 'life', accent: '#7b5bb5', light: '#efe8f8', deep: '#4f2f80' },
];
export const FINAL_THEME: SectionTheme = {
  id: 'about',
  accent: '#169d69',
  light: '#e3f8ee',
  deep: '#0d7a50',
};
