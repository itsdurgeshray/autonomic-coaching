'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AccountMenu } from '@/components/account/AccountMenu';
import { AreaTiles, BANNER_GRAIN } from '@/components/account/AreaTiles';
import { BrandMark } from '@/components/account/BrandMark';
import { NextStepCard } from '@/components/account/NextStepCard';
import { ProfileCard } from '@/components/account/ProfileCard';
import { Icon } from '@/components/ui/Icon';
import { UpcomingBanner } from '@/components/account/portal/RecordParts';
import { discoveryHref, hasLiveCall } from '@/lib/account/discoveryCall';
import { cn } from '@/lib/cn';
import { accountCopy, profileCopy } from '@/content/account';
import { readAssessmentSummary, type AssessmentSummary } from '@/lib/assessment/summary';
import { accountActions, useAccount } from '@/lib/account/store';

export type AccountDashboardProps = { brand: string };

/* Fine grain over the banner so it reads as a surface, not a flat fill */
export function AccountDashboard({ brand }: AccountDashboardProps) {
  const router = useRouter();
  const account = useAccount();
  /* Rendered only on the client (behind RequireSession), so local progress can be read straight away */
  const [summary] = useState<AssessmentSummary | null>(() => readAssessmentSummary());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (account.isReady && account.session && !account.profile)
      router.replace('/onboarding/profile');
  }, [account.isReady, account.session, account.profile, router]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!account.profile || !account.session) return null;
  const name = account.profile.fullName;
  const signOut = () => {
    accountActions.signOut();
    router.push('/login');
  };
  const s = accountCopy.assessmentStatus;
  const note: Record<string, string> = {
    assessments: !summary?.answered
      ? s.notStarted
      : summary.isComplete
        ? s.complete
        : s.done(summary.percent),
  };

  return (
    <div className="min-h-svh">
      {/* Brand bar: sits on the banner, turns white with a hairline once the page scrolls */}
      <header
        className={cn(
          'sticky top-0 z-30 transition-[background-color,box-shadow] duration-200',
          isScrolled
            ? 'bg-white shadow-[0_1px_0_var(--line-2),0_8px_24px_-16px_rgba(2,10,29,.2)]'
            : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex max-w-[1312px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
          <BrandMark name={brand} />
          <div className="flex items-center gap-1 md:gap-3">
            <Link
              href={accountCopy.help.href}
              className="ds-btn ds-btn-ghost max-sm:w-10 max-sm:px-0"
            >
              <Icon name="i-question" className="ds-ico text-[20px]" />
              <span className="max-sm:sr-only">{accountCopy.help.label}</span>
            </Link>
            <AccountMenu
              initial={name.charAt(0).toUpperCase()}
              labels={accountCopy.menu}
              onProfile={() =>
                document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' })
              }
              onSignOut={signOut}
            />
          </div>
        </div>
      </header>

      {/* Banner: greeting and the account areas, as in the account design */}
      <div className="relative isolate -mt-[64px] overflow-hidden bg-[linear-gradient(180deg,#dcefe5_0%,#e7f3ed_100%)] pt-[64px] md:-mt-[72px] md:pt-[72px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-30 mix-blend-multiply"
          style={{ backgroundImage: BANNER_GRAIN }}
        />
        <div className="mx-auto max-w-[1312px] px-4 pt-4 pb-8 md:px-8 md:pt-8 md:pb-10">
          <p className="ds-t-14 ds-c-2">{accountCopy.greeting}</p>
          <h1 className="ds-t-page ds-w-500 mt-3">{name}</h1>
          <AreaTiles notes={note} className="mt-6" />
        </div>
      </div>

      <main
        id="main"
        className="mx-auto flex max-w-[1312px] flex-col gap-6 px-4 pt-8 pb-16 md:px-8 md:pt-10"
      >
        {hasLiveCall(account.intake) && (
          <UpcomingBanner
            title="Discovery call with Justin Maguire"
            at={account.intake.callAt!}
            href={discoveryHref}
          />
        )}
        <NextStepCard intake={account.intake} assessment={summary} />
        <ProfileCard
          profile={account.profile}
          email={account.session.email}
          copy={accountCopy}
          profileText={profileCopy}
          onSignOut={signOut}
        />
      </main>
    </div>
  );
}
