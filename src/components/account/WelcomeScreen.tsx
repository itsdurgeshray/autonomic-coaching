'use client';

import Image from 'next/image';
import { BrandMark } from '@/components/account/BrandMark';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { profileCopy } from '@/content/account';
import { requestCoaching } from '@/content/requestCoaching';
import { accountActions, hasAssessmentConsent, useAccount } from '@/lib/account/store';

export type WelcomeScreenProps = { brand: string };

/** Full-screen moment after Request Coaching qualifies someone: the journey has begun, then one clear next step */
export function WelcomeScreen({ brand }: WelcomeScreenProps) {
  const { intake, profile } = useAccount();
  const c = requestCoaching.qualified;
  const first = intake.details?.firstName?.trim() ?? '';
  const router = useRouter();
  const hasConsent = hasAssessmentConsent(profile);
  const [edu, setEdu] = useState(!!profile?.hasEducationalConsent);
  const [data, setData] = useState(!!profile?.hasDataConsent);
  const [showError, setShowError] = useState(false);
  const consent = profileCopy.consents;

  /* The two assessment consents are asked once, here, before the questionnaire opens */
  function start() {
    if (!hasConsent) {
      if (!edu || !data) return setShowError(true);
      if (profile)
        accountActions.saveProfile({
          ...profile,
          hasEducationalConsent: true,
          hasDataConsent: true,
        });
    }
    router.push('/assessment');
  }

  return (
    <div className="welcome relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* Soft light from above and a slow halo behind the egg, the first life stage of the assessment */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_0%,var(--g-100)_0%,var(--mist)_38%,var(--page)_78%)]"
      />
      <header className="mx-auto flex w-full max-w-[1200px] justify-center px-4 py-5 md:px-8">
        <BrandMark name={brand} />
      </header>
      <main
        id="main"
        className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center justify-center px-4 pb-12 text-center md:px-8"
      >
        <div className="welcome-egg relative grid size-40 place-items-center md:size-48">
          <span aria-hidden="true" className="welcome-ring" />
          <span aria-hidden="true" className="welcome-ring welcome-ring-2" />
          <Image
            src="/assessment/stages/s0.png"
            alt=""
            width={240}
            height={240}
            priority
            className="relative size-28 md:size-32"
          />
        </div>
        <p className="ds-badge ds-success ds-pill mt-2 animate-[rise_.6s_var(--ease)_.15s_both]">
          <Icon name="check" className="ds-ico" />
          {c.eyebrow}
        </p>
        <Heading
          as="h1"
          look="h2"
          className="mt-4 animate-[rise_.6s_var(--ease)_.25s_both] font-normal"
        >
          {c.title}
        </Heading>
        <p className="ds-t-lead ds-c-2 mt-4 max-w-[40ch] animate-[rise_.6s_var(--ease)_.35s_both]">
          {c.welcome(first)} {c.body}
        </p>

        <ol
          aria-label={c.nextTitle}
          className="mt-10 grid w-full animate-[rise_.6s_var(--ease)_.45s_both] gap-2 text-left sm:grid-cols-3 sm:gap-3"
        >
          {c.next.map((n, i) => (
            <li
              key={n.title}
              className={
                i === 0
                  ? 'border-g-600 bg-card flex items-center gap-3 rounded-[16px] border p-4 shadow-[inset_0_0_0_1px_var(--g-600)] sm:flex-col sm:items-start sm:gap-2'
                  : 'border-line-2 flex items-center gap-3 rounded-[16px] border bg-white/60 p-4 sm:flex-col sm:items-start sm:gap-2'
              }
            >
              <span
                aria-hidden="true"
                className={
                  i === 0
                    ? 'ds-t-12 ds-num bg-g-700 grid size-7 shrink-0 place-items-center rounded-full text-white'
                    : 'ds-t-12 ds-num bg-n-50 ds-c-2 grid size-7 shrink-0 place-items-center rounded-full'
                }
              >
                {i + 1}
              </span>
              <span>
                <span className="ds-t-14 ds-w-500 text-ink block">{n.title}</span>
                <span className="ds-t-12 ds-c-2 block">{n.when}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex w-full animate-[rise_.6s_var(--ease)_.55s_both] flex-col items-center gap-2">
          {!hasConsent && (
            <fieldset className="mb-4 flex w-full max-w-[560px] flex-col gap-3 text-left">
              <legend className="sr-only">{consent.error}</legend>
              <Checkbox
                checked={edu}
                aria-invalid={(showError && !edu) || undefined}
                onChange={(e) => setEdu(e.target.checked)}
                label={consent.educational.label}
              />
              <Checkbox
                checked={data}
                aria-invalid={(showError && !data) || undefined}
                onChange={(e) => setData(e.target.checked)}
                label={
                  <>
                    {consent.data.before}{' '}
                    <Link href={consent.data.privacy.href} className="ds-link ds-ink">
                      {consent.data.privacy.label}
                    </Link>
                    .
                  </>
                }
              />
              {showError && (!edu || !data) && (
                <p role="alert" className="ds-f-error">
                  <Icon name="i-warning-circle" className="ds-ico" />
                  {consent.error}
                </p>
              )}
            </fieldset>
          )}
          <Button size="xl" isBlock onClick={start} className="sm:w-auto sm:min-w-[300px]">
            {c.cta} <Icon name="arrow" className="ds-ico" />
          </Button>
          <ButtonLink href="/book" variant="ghost" size="md">
            {c.book}
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
