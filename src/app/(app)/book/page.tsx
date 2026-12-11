import type { Metadata } from 'next';
import { BookCall } from '@/components/account/BookCall';
import { RequireSession } from '@/components/account/RequireSession';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Book your discovery call',
  description: 'Book a free 30-minute discovery call with Justin. Discovery calls run on Tuesdays.',
  path: '/book',
  isPrivate: true,
});

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ change?: string }>;
}) {
  const { change } = await searchParams;
  return (
    <RequireSession>
      <BookCall isChange={change === '1'} />
    </RequireSession>
  );
}
