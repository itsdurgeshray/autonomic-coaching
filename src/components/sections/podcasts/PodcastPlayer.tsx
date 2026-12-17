'use client';

import { createContext, useContext, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { embedUrl, listenUrl, type Episode } from '@/content/podcasts';

const PlayerCtx = createContext<{ current: Episode | null; play: (e: Episode) => void }>({
  current: null,
  play: () => {},
});

/** One player docked to the foot of the page. Nothing loads from Apple until someone presses Play. */
export function PodcastPlayerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Episode | null>(null);
  return (
    <PlayerCtx.Provider value={{ current, play: setCurrent }}>
      {children}
      {current && (
        <aside className="dock" aria-label="Podcast player">
          <div className="dock-top">
            <p>{current.show}</p>
            <a href={listenUrl(current)} target="_blank" rel="noopener noreferrer">
              Open in Apple Podcasts
            </a>
            <button type="button" aria-label="Close player" onClick={() => setCurrent(null)}>
              <Icon name="i-x" className="pi" />
            </button>
          </div>
          <iframe
            key={current.id}
            src={embedUrl(current)}
            title={`Play ${current.title}`}
            allow="autoplay *; encrypted-media *"
            sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
          />
        </aside>
      )}
    </PlayerCtx.Provider>
  );
}

export function PlayButton({
  episode,
  className,
  label = 'Play',
}: {
  episode: Episode;
  className?: string;
  label?: string;
}) {
  const { current, play } = useContext(PlayerCtx);
  const isOpen = current?.id === episode.id;
  return (
    <button
      type="button"
      className={cn('play', isOpen && 'on', className)}
      aria-label={`${isOpen ? 'Open in player' : label}: ${episode.title}`}
      onClick={() => play(episode)}
    >
      <span className="play-ic">
        <Icon name="i-play" className="pi" />
      </span>
      {isOpen ? 'In player' : label}
    </button>
  );
}
