'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { PlayButton } from '@/components/sections/podcasts/PodcastPlayer';
import { episodes, lengthLabel, lenses, type Lens } from '@/content/podcasts';

/** Body, mind and life filter the episode cards; pressing the chosen one again shows them all */
export function ExploreSection() {
  const [lens, setLens] = useState<Lens | null>(null);
  const shown = lens ? episodes.filter((e) => e.lens === lens) : episodes;
  return (
    <section className="sec" id="episodes" aria-labelledby="podcasts-explore-title">
      <div className="wrap">
        <div className="head">
          <h2 id="podcasts-explore-title">Explore by what shapes your health</h2>
        </div>
        <div className="pick" role="group" aria-label="Show episodes about">
          {lenses.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={lens === l.id}
              onClick={() => setLens(lens === l.id ? null : l.id)}
            >
              <span className="pick-ic">
                <Icon name={l.icon} className="pi" />
              </span>
              <span>
                <strong>{l.title}</strong>
                <span>{l.body}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="ep-bar">
          <p role="status">
            {lens
              ? `${shown.length} episodes on ${lenses.find((l) => l.id === lens)!.title.toLowerCase()}`
              : `All ${shown.length} episodes`}
          </p>
          {lens && (
            <button type="button" onClick={() => setLens(null)}>
              Show all episodes
            </button>
          )}
        </div>
        <ul role="list" className="eps">
          {shown.map((e) => (
            <li key={e.id} className="ep">
              <p className="ep-show">{e.show}</p>
              <h3>{e.title}</h3>
              <p className="ep-learn">{e.learn}</p>
              <div className="ep-foot">
                <PlayButton episode={e} />
                <span>
                  {lengthLabel(e.length)} · {e.year}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
