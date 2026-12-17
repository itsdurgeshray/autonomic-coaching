import Image from 'next/image';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';
import { PlayButton } from '@/components/sections/podcasts/PodcastPlayer';
import { lengthLabel, startHere } from '@/content/podcasts';

export function StartHereSection() {
  return (
    <section className="sec pt0" id="start" aria-labelledby="podcasts-start-title">
      <div className="wrap">
        <div className="start">
          <div className="start-copy">
            <SiteEyebrow>Start here</SiteEyebrow>
            <h2 id="podcasts-start-title">{startHere.title}</h2>
            <p className="start-learn">{startHere.learn}</p>
            <div className="ep-foot">
              <PlayButton episode={startHere} label="Play episode" />
              <span>
                {startHere.show} · {lengthLabel(startHere.length)}
              </span>
            </div>
          </div>
          <div className="start-ph">
            <Image
              src="/images/justin-with-book.png"
              alt="Justin Maguire holding a red hardback book"
              width={960}
              height={1418}
              sizes="(min-width: 1024px) 36vw, 80vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
