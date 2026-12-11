import { ThreeLenses, type Lens } from '@/components/patterns/ThreeLenses';
import { CalmRepairResilience } from '@/components/patterns/CalmRepairResilience';
import { setback, stageNote, stages, stressIntro } from '@/content/coachingApproach';

const LENSES: Lens[] = [
  {
    icon: 'i-heartbeat',
    title: 'Your body',
    tag: 'Pathophysiology',
    body: 'Sleep, stress hormones, heart-rate variability, blood sugar, digestion and lab results.',
  },
  {
    icon: 'i-brain',
    title: 'Your mind',
    tag: 'Biopsychosocial',
    body: 'Stress, mood and how you cope under pressure.',
  },
  {
    icon: 'i-globe-hemisphere-west',
    title: 'Your life',
    tag: 'Ecological',
    body: 'Work demands, travel and time zones, relationships, daily routine and the seasons of your business.',
  },
];

export function WhyTheSameSymptomSection() {
  return (
    <>
      <section className="sec pt0" aria-labelledby="how-it-works-symptom-title">
        <div className="wrap symptom">
          <div>
            <h2 id="how-it-works-symptom-title">Why the same symptom can need a different plan</h2>
            <p className="lede">
              Two people can sleep badly, or run out of energy by mid-afternoon, for very different
              reasons. So we look at three areas together.
            </p>
            <p className="body">
              We look at these together, because a symptom rarely has a single cause. Considering
              all three helps shape guidance around your circumstances, and adapt it as those
              circumstances change.
            </p>
          </div>
          <ThreeLenses items={LENSES} />
        </div>
      </section>
      <section className="sec tint" aria-labelledby="how-it-works-stress-title">
        <div className="wrap">
          <div className="split-head">
            <h2 id="how-it-works-stress-title">{stressIntro.title}</h2>
            <p className="lede">{stressIntro.lede}</p>
          </div>
          <CalmRepairResilience stages={stages} note={stageNote} setback={setback} />
        </div>
      </section>
    </>
  );
}
