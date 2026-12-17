import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/sections/how-it-works/HeroSection';
import { TheProcessAtAGlanceSection } from '@/components/sections/how-it-works/TheProcessAtAGlanceSection';
import { TheFirstCallAndYourAssessmentSection } from '@/components/sections/how-it-works/TheFirstCallAndYourAssessmentSection';
import { WhyTheSameSymptomSection } from '@/components/sections/how-it-works/WhyTheSameSymptomSection';
import { WhatYourPlanCanIncludeSection } from '@/components/sections/how-it-works/WhatYourPlanCanIncludeSection';
import { WhatATypicalWeekLooksLikeSection } from '@/components/sections/how-it-works/WhatATypicalWeekLooksLikeSection';
import { HowLongCoachingLastsSection } from '@/components/sections/how-it-works/HowLongCoachingLastsSection';
import { WhatCoachingAsksOfYouSection } from '@/components/sections/how-it-works/WhatCoachingAsksOfYouSection';
import { WhoCoachingIsForSection } from '@/components/sections/how-it-works/WhoCoachingIsForSection';
import { FAQSection } from '@/components/sections/how-it-works/FAQSection';
import { RequestCTASection } from '@/components/sections/how-it-works/RequestCTASection';
import '@/styles/pages/how-it-works.css';

export const metadata: Metadata = buildMetadata({
  title: 'How It Works',
  description:
    'How Autonomic Coaching works: a short assessment, a free discovery call with Justin, then a 6-, 12- or 18-month programme with ongoing reviews and licensed medical oversight.',
  path: '/how-it-works',
});

export default function HowItWorksPage() {
  return (
    <div data-page="how-it-works" className="page-root">
      <HeroSection />
      <TheProcessAtAGlanceSection />
      <TheFirstCallAndYourAssessmentSection />
      <WhyTheSameSymptomSection />
      <WhatYourPlanCanIncludeSection />
      <WhatATypicalWeekLooksLikeSection />
      <HowLongCoachingLastsSection />
      <WhatCoachingAsksOfYouSection />
      <WhoCoachingIsForSection />
      <FAQSection />
      <RequestCTASection />
    </div>
  );
}
