import { Icon } from '@/components/ui/Icon';
import { CalmRepairResilience } from '@/components/patterns/CalmRepairResilience';
import { ThreeLenses, type Lens } from '@/components/patterns/ThreeLenses';
import { SiteTextLink } from '@/components/ui/SiteTextLink';

const LENSES: Lens[] = [
  {
    icon: 'i-heartbeat',
    title: 'Body',
    tag: 'Pathophysiology',
    body: 'The biological processes that influence your energy, health and recovery.',
  },
  {
    icon: 'i-brain',
    title: 'Mind',
    tag: 'Biopsychosocial',
    body: 'Your stress load, beliefs, workload and relationships.',
  },
  {
    icon: 'i-globe-hemisphere-west',
    title: 'Life',
    tag: 'Ecological',
    body: 'What shifts around you over time, such as travel, time zones, seasons and business cycles.',
  },
];

const STAGES = [
  {
    title: 'Calm',
    body: 'First, he settles the stress response and steadies your daily rhythm of sleep, meals, movement and light.',
  },
  {
    title: 'Repair',
    body: 'Then he helps your body get what it needs to repair, while our collaborating doctor treats the specific drivers behind how you feel. Every medical decision sits with the doctor.',
  },
  {
    title: 'Resilience',
    body: 'Finally, he helps you rebuild capacity and the confidence to manage your health on your own, through travel, deadlines and changing demands.',
  },
];

export function HowILookAtHealthSection() {
  return (
    <>
      <section className="sec" aria-labelledby="about-howilookathealth-title">
        <div className="wrap look">
          <ThreeLenses items={LENSES} />
          <div>
            <h2 id="about-howilookathealth-title">How Justin approaches health</h2>
            <p className="lead">
              Justin looks at health as a set of interconnected systems shaped by a person’s
              biology, psychology and environment, rather than interpreting a single lab value or
              diagnosis in isolation. For a founder or executive, that means considering energy,
              sleep, focus and stress alongside the demands of the life they’ve built.
            </p>
            <p className="body">
              He reads every client through three lenses. That’s why two clients with the same
              symptom, such as poor recovery, may receive different guidance based on their
              individual circumstances.
            </p>
            <p className="body">
              Behind the lenses sit the fields he draws on: psychoneuroimmunology (how the mind,
              nervous system and immune system communicate), biochemistry, nutritional science and
              neuroscience.
            </p>
          </div>
        </div>
      </section>
      <section className="sec tint" aria-labelledby="about-stress-title">
        <div className="wrap">
          <div className="split-head">
            <h2 id="about-stress-title">Why he starts by supporting your stress response</h2>
            <p className="lede">
              When stress and recovery are out of balance, even a well-designed health plan can be
              difficult to sustain. Justin works progressively, adapting each stage to your needs
              and response.
            </p>
          </div>
          <CalmRepairResilience
            stages={STAGES}
            note="Each stage is reviewed every two weeks, so the pace follows how you respond."
          />
          <div className="stage-link">
            <SiteTextLink href="/how-it-works">
              See how coaching works <Icon name="arrow" />
            </SiteTextLink>
          </div>
        </div>
      </section>
    </>
  );
}
