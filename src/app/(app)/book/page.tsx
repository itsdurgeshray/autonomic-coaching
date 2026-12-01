import type { Metadata } from 'next';
import { BookCall } from '@/components/account/BookCall';
import { RequireSession } from '@/components/account/RequireSession';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Book your discovery call',
  description: 'Book a free 30-minute discovery call with Justin. Discovery calls run on Tuesdays.',
  path: '/book',
  isPrivate: true,
});

export default function BookPage() {
  return (
    <RequireSession>
      <BookCall brand={site.name} />
    </RequireSession>
  );
}
