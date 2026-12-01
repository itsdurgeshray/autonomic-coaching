import type { Metadata } from 'next';
import { RequestLanding } from '@/components/sections/request/RequestLanding';
import { buildMetadata } from '@/lib/seo';
import '@/styles/pages/home.css';
import '@/styles/pages/contact.css';
import '@/styles/pages/request.css';

export const metadata: Metadata = buildMetadata({
  title: 'Request Coaching with Justin Maguire',
  description:
    'Private, science-led, one-to-one coaching for self-made founders and executives. Take a two-minute assessment, then book a free 30-minute discovery call with Justin.',
  path: '/request',
});

export default function RequestPage() {
  return <RequestLanding />;
}
