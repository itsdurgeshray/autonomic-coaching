import { CalmRepairResilience } from '@/components/patterns/CalmRepairResilience';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';
import { setback, stageNote, stages, stressIntro } from '@/content/coachingApproach';

export function WhyTheOrderMattersSection() {
  return (
    <section className="sec tint" id="order" aria-labelledby="home-order-title">
      <div className="wrap">
        <div className="split-head">
          <div>
            <SiteEyebrow>{stressIntro.eyebrow}</SiteEyebrow>
            <h2 id="home-order-title">{stressIntro.title}</h2>
          </div>
          <p className="lede">{stressIntro.lede}</p>
        </div>
        <CalmRepairResilience stages={stages} note={stageNote} setback={setback} hasCta />
      </div>
    </section>
  );
}
