'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AccountMenu } from '@/components/account/AccountMenu';
import { BrandMark } from '@/components/account/BrandMark';
import { Heading } from '@/components/ui/Heading';
import { Icon, type IconProps } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { accountCopy } from '@/content/account';
import { accountActions, useAccount } from '@/lib/account/store';
import { site } from '@/lib/site';

export type PortalShellProps = {
  title: string;
  intro?: string;
  eyebrow?: React.ReactNode;
  back?: { label: string; href: string };
  /** Shown beside the title, for example a status badge or an action */
  aside?: React.ReactNode;
  /** The five account areas under the title, with this one marked current */
  area?: string;
  /** Small control beside the title, for example a copy button */
  titleAddon?: React.ReactNode;
  /** First card overlaps the banner, as in the report and list designs */
  isOverlap?: boolean;
  children: React.ReactNode;
};

/** Client area page: the account banner (brand, Help, avatar menu, title) over the page content */
export function PortalShell({
  title,
  intro,
  eyebrow,
  back,
  aside,
  area,
  titleAddon,
  isOverlap,
  children,
}: PortalShellProps) {
  const router = useRouter();
  const { profile, session } = useAccount();
  const initial = (profile?.fullName || session?.email || 'A').charAt(0).toUpperCase();

  return (
    <div className="min-h-svh">
      <div className="bg-[linear-gradient(180deg,#dcefe5_0%,#e7f3ed_100%)]">
        <header className="mx-auto flex max-w-[1312px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
          <BrandMark name={site.name} />
          <div className="flex items-center gap-1 md:gap-3">
            <Link href="/help" className="ds-btn ds-btn-ghost max-sm:w-10 max-sm:px-0">
              <Icon name="i-question" className="ds-ico text-[20px]" />
              <span className="max-sm:sr-only">{accountCopy.help.label}</span>
            </Link>
            <AccountMenu
              initial={initial}
              labels={accountCopy.menu}
              onProfile={() => router.push('/account#profile')}
              onSignOut={() => {
                accountActions.signOut();
                router.push('/login');
              }}
            />
          </div>
        </header>
        <div
          className={cn(
            'mx-auto max-w-[1312px] px-4 pt-4 md:px-8 md:pt-8',
            isOverlap ? 'pb-24 md:pb-28' : 'pb-8 md:pb-10',
          )}
        >
          {back && (
            <Link
              href={back.href}
              className="ds-t-14 ds-c-2 hover:text-ink inline-flex items-center gap-1.5"
            >
              <Icon name="i-caret-left" className="ds-ico text-[16px]" />
              {back.label}
            </Link>
          )}
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {eyebrow && <div className="ds-t-12 ds-c-2 mb-1">{eyebrow}</div>}
              <div className="flex items-center gap-1">
                <Heading as="h1" look="page" className="ds-w-500">
                  {title}
                </Heading>
                {titleAddon}
              </div>
              {intro && <p className="ds-t-14 ds-c-2 mt-1 max-w-[60ch]">{intro}</p>}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </div>
          {area && <AreaNav current={area} />}
        </div>
      </div>
      <main
        id="main"
        className={cn(
          'mx-auto flex max-w-[1312px] flex-col gap-6 px-4 pb-16 md:px-8',
          isOverlap ? '-mt-20 md:-mt-24' : 'pt-6 md:pt-8',
        )}
      >
        {children}
      </main>
    </div>
  );
}

/** The account areas as cards in the banner; the current one is marked */
function AreaNav({ current }: { current: string }) {
  return (
    <nav aria-label="Account areas" className="-mx-4 mt-6 overflow-x-auto px-4 md:mx-0 md:px-0">
      <ul role="list" className="grid min-w-[640px] grid-cols-5 gap-3 md:gap-4">
        {accountCopy.tiles.map((t) => {
          const isCur = t.id === current;
          return (
            <li key={t.id}>
              <Link
                href={t.href ?? '/account'}
                aria-current={isCur ? 'page' : undefined}
                className={cn(
                  'flex h-[96px] flex-col justify-between rounded-[16px] border p-4 transition-colors',
                  isCur
                    ? 'border-g-600 bg-white shadow-[inset_0_0_0_1px_var(--g-600)]'
                    : 'border-white/60 bg-white/65 hover:bg-white/90',
                )}
              >
                <Icon
                  name={t.icon as IconProps['name']}
                  className="ds-ico text-g-600 text-[28px]"
                />
                <span className="ds-t-14 ds-w-500 text-ink">{t.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
