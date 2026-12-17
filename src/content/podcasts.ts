/* Podcasts page. Copy from the client's "Podcasts with Justin Maguire" document.
   Every episode is a published interview with Justin, checked against Apple Podcasts; the one-line
   summaries are written from each show's own episode description. Lengths are rounded to the minute. */

export type Lens = 'body' | 'mind' | 'life';

export type Episode = {
  id: string;
  title: string;
  show: string;
  /** Minutes */
  length: number;
  year: number;
  learn: string;
  lens: Lens;
  /** Apple Podcasts ids: show, then episode */
  apple: [show: number, episode: number];
};

export const embedUrl = ({ apple: [show, ep] }: Episode) =>
  `https://embed.podcasts.apple.com/us/podcast/id${show}?i=${ep}&theme=light`;
export const listenUrl = ({ apple: [show, ep] }: Episode) =>
  `https://podcasts.apple.com/us/podcast/id${show}?i=${ep}`;
export const lengthLabel = (min: number) =>
  min < 60 ? `${min} min` : `${Math.floor(min / 60)} hr${min % 60 ? ` ${min % 60} min` : ''}`;

export const lenses = [
  {
    id: 'body',
    icon: 'i-heartbeat',
    title: 'Your body',
    body: 'How you produce, regulate and recover energy',
  },
  {
    id: 'mind',
    icon: 'i-brain',
    title: 'Your mind',
    body: 'Stress, beliefs, workload and relationships',
  },
  {
    id: 'life',
    icon: 'i-globe-hemisphere-west',
    title: 'Your life',
    body: 'Travel, time zones, seasons and business cycles',
  },
] as const;

export const startHere: Episode = {
  id: 'body-composition',
  title: 'How to take control of your health and body composition the right way',
  show: 'Evolve. health. strength. aesthetics',
  length: 54,
  year: 2020,
  learn: 'How to change your body from the inside out, with functional medicine and interventions.',
  lens: 'body',
  apple: [1494916626, 1000496591284],
};

export const episodes: Episode[] = [
  {
    id: 'right-for-you',
    title: 'Getting the best biohacking techniques and procedures that is right for you',
    show: 'The Kris Gethin Podcast',
    length: 51,
    year: 2023,
    learn: 'Why a method that works for someone else may not work the same way for you.',
    lens: 'body',
    apple: [1327658470, 1000595681689],
  },
  {
    id: 'trauma-biology',
    title: 'How Th2 dominance, autoimmunity and trauma shape your biology',
    show: 'Live Beyond the Norms',
    length: 62,
    year: 2025,
    learn: 'How stress and emotional wounds can affect your immune system as well as your mind.',
    lens: 'mind',
    apple: [1714886566, 1000736214076],
  },
  {
    id: 'focus-energy',
    title: 'Overlooked hacks to maximise your focus, energy and overall health',
    show: 'The Ideal Day Podcast with Adam Parker',
    length: 61,
    year: 2023,
    learn: 'The parts of health people often overlook when they want steady daily energy.',
    lens: 'life',
    apple: [1457973622, 1000627567779],
  },
  {
    id: 'immunometabolism',
    title: 'Everything to know about immunometabolism and the cell danger response',
    show: 'vP life',
    length: 131,
    year: 2025,
    learn: 'A long, detailed look at how immunity and metabolism work together.',
    lens: 'body',
    apple: [1742961550, 1000715961150],
  },
  {
    id: 'nervous-system',
    title: 'Bidirectional restoration of the nervous system',
    show: 'Salute e Biohacking',
    length: 84,
    year: 2023,
    learn: 'Justin’s approach to restoring the nervous system, in an interview in English.',
    lens: 'mind',
    apple: [1558524361, 1000622663046],
  },
  {
    id: 'gut-health',
    title: 'Why you should care about your gut health',
    show: 'Tradie Business School Podcast',
    length: 39,
    year: 2022,
    learn: 'Signs of poor gut health to watch for when you’re busy running a business.',
    lens: 'life',
    apple: [1544187908, 1000576291842],
  },
  {
    id: 'blood-tests',
    title: 'How organic acids, prolactin and DUTCH tests shaped my personal health strategy',
    show: 'The Kris Gethin Podcast',
    length: 56,
    year: 2022,
    learn:
      'How testing helps you find what suits you, and why there’s no one-size-fits-all answer.',
    lens: 'body',
    apple: [1327658470, 1000567317381],
  },
  {
    id: 'stress-fatigue',
    title: 'Stress and fatigue, part 1',
    show: 'Pro Body Talks with Andreea Tina',
    length: 21,
    year: 2019,
    learn: 'A short first conversation on stress and fatigue. Two more parts follow.',
    lens: 'mind',
    apple: [1479671334, 1000450842743],
  },
  {
    id: 'health-coach',
    title: 'Why everyone needs a health coach',
    show: 'The Made to Thrive Show',
    length: 71,
    year: 2023,
    learn: 'A wider conversation about the less tangible parts of life and health.',
    lens: 'life',
    apple: [1509452847, 1000593868408],
  },
];
