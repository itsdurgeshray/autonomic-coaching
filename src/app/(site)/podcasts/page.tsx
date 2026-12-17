import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/sections/podcasts/HeroSection';
import { PodcastPlayerProvider } from '@/components/sections/podcasts/PodcastPlayer';
import { ExploreSection } from '@/components/sections/podcasts/ExploreSection';
import { StartHereSection } from '@/components/sections/podcasts/StartHereSection';
import { RequestCoachingSection } from '@/components/sections/podcasts/RequestCoachingSection';
import '@/styles/pages/podcasts.css';

export const metadata: Metadata = buildMetadata({
  title: 'Podcasts with Justin Maguire',
  description:
    'Hear Justin Maguire talk about food, supplements and body composition, and why two people with the same symptoms can need different plans.',
  path: '/podcasts',
});

export default function PodcastsPage() {
  return (
    <div data-page="podcasts" className="page-root">
      <PodcastPlayerProvider>
        <HeroSection />
        <ExploreSection />
        <StartHereSection />
        <RequestCoachingSection />
      </PodcastPlayerProvider>
    </div>
  );
}
