'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Icon } from '@/components/ui/Icon';
import { profileCopy } from '@/content/account';
import { accountActions, hasAssessmentConsent, useAccount } from '@/lib/account/store';

export type StartAssessmentProps = { label: string; className?: string };

/** The two assessment consents (asked once) and the button that opens the questionnaire */
export function StartAssessment({ label, className }: StartAssessmentProps) {
  const router = useRouter();
  const { profile } = useAccount();
  const hasConsent = hasAssessmentConsent(profile);
  const [edu, setEdu] = useState(!!profile?.hasEducationalConsent);
  const [data, setData] = useState(!!profile?.hasDataConsent);
  const [showError, setShowError] = useState(false);
  const consent = profileCopy.consents;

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
    <div className={className}>
      {!hasConsent && (
        <fieldset className="mb-4 flex w-full flex-col gap-3 text-left">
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
      <Button size="xl" isBlock onClick={start} className="sm:w-auto sm:min-w-[280px]">
        {label} <Icon name="arrow" className="ds-ico" />
      </Button>
    </div>
  );
}
