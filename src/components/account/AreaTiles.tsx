import Link from 'next/link';
import { Icon, type IconProps } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { accountCopy } from '@/content/account';

/** Paper grain laid over the account banner */
export const BANNER_GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.01 0 0 0 0 0.15 0 0 0 0 0.13 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")";

export type AreaTilesProps = {
  /** id of the area being viewed; it gets the selected ring */
  current?: string;
  /** Short status per area, for example the assessment's progress */
  notes?: Record<string, string | undefined>;
  className?: string;
};

/** The five account areas as one set of cards, used on /account and on every area page */
export function AreaTiles({ current, notes = {}, className }: AreaTilesProps) {
  return (
    <nav
      aria-label="Account areas"
      className={cn(
        '-mx-4 snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] overflow-x-auto px-4 md:mx-0 md:px-0',
        className,
      )}
    >
      <ul role="list" className="flex gap-3 md:grid md:grid-cols-5 md:gap-4 lg:gap-5">
        {accountCopy.tiles.map((t) => {
          const isCur = t.id === current;
          const note = notes[t.id];
          return (
            <li
              key={t.id}
              className={cn(
                'relative flex h-[112px] w-[156px] shrink-0 snap-start flex-col justify-between rounded-[16px] p-4 transition-[background-color,box-shadow] duration-200 md:h-[120px] md:w-auto md:p-5',
                isCur
                  ? 'bg-white shadow-[inset_0_0_0_1.5px_var(--g-600),0_1px_2px_rgba(2,10,29,.05)]'
                  : 'bg-white/65 shadow-[inset_0_0_0_1px_rgba(255,255,255,.6),0_1px_2px_rgba(2,10,29,.05)] backdrop-blur-md hover:bg-white/90',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <Icon
                  name={t.icon as IconProps['name']}
                  className="ds-ico text-g-600 text-[32px] md:text-[36px]"
                />
                {note && (
                  <span className="ds-t-12 text-g-700 text-right whitespace-nowrap">{note}</span>
                )}
              </div>
              <Link
                href={t.href ?? '/account'}
                aria-current={isCur ? 'page' : undefined}
                className="ds-t-16 ds-w-500 text-ink focus-visible:after:outline-g-600 outline-none after:absolute after:inset-0 after:rounded-[16px] focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
              >
                {t.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
