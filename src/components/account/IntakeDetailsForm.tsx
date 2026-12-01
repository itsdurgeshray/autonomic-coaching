'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ZohoMark } from '@/components/ui/ZohoMark';
import { Checkbox } from '@/components/ui/Checkbox';
import { Field, describedBy } from '@/components/ui/Field';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { PhoneInput, splitPhone } from '@/components/ui/PhoneInput';
import { SelectInput } from '@/components/ui/SelectInput';
import { TextInput } from '@/components/ui/TextInput';
import { countries, diallingCodes } from '@/content/countries';
import { requestCoaching } from '@/content/requestCoaching';
import type { IntakeDetails } from '@/lib/account/types';

const copy = requestCoaching.step2;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY: IntakeDetails = {
  firstName: '',
  lastName: '',
  email: '',
  country: '',
  phone: '',
  hasConsent: false,
  hasMarketing: false,
};

type Key = 'firstName' | 'lastName' | 'email' | 'country' | 'phone' | 'hasConsent';
type Errors = Partial<Record<Key, string>>;

function validate(d: IntakeDetails): Errors {
  const e: Errors = {};
  if (!d.firstName.trim()) e.firstName = copy.fields.firstName.error;
  if (!d.lastName.trim()) e.lastName = copy.fields.lastName.error;
  if (!EMAIL.test(d.email.trim())) e.email = copy.fields.email.error;
  if (!d.country) e.country = copy.fields.country.error;
  if (splitPhone(d.phone, diallingCodes, '').rest.replace(/\D/g, '').length < 6)
    e.phone = copy.fields.phone.error;
  if (!d.hasConsent) e.hasConsent = copy.consentError;
  return e;
}

export type IntakeDetailsFormProps = {
  initial: IntakeDetails | null;
  onBack: () => void;
  onSubmit: (details: IntakeDetails) => void;
};

/** Step 2: contact details and consent. The marketing opt-in is optional and unticked by default. */
export function IntakeDetailsForm({ initial, onBack, onSubmit }: IntakeDetailsFormProps) {
  const [form, setForm] = useState<IntakeDetails>(initial ?? EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const f = copy.fields;
  const code = countries.find((c) => c.value === form.country)?.code ?? '+44';

  function set<K extends keyof IntakeDetails>(k: K, v: IntakeDetails[K]) {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k as Key]) setErrors((x) => ({ ...x, [k]: undefined }));
  }

  /* Choosing a country fills its dialling code and keeps any number already typed */
  function setCountry(value: string) {
    const next = countries.find((c) => c.value === value)?.code;
    const { rest } = splitPhone(form.phone, diallingCodes, code);
    setForm((p) => ({ ...p, country: value, phone: next && rest ? `${next} ${rest}` : p.phone }));
    setErrors((x) => ({ ...x, country: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    onSubmit({
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    });
  }

  const text = (k: 'firstName' | 'lastName' | 'email', type: string, autoComplete: string) => (
    <Field id={id(k)} label={f[k].label} error={errors[k]} isRequired isCompact>
      <TextInput
        id={id(k)}
        scale="md"
        type={type}
        autoComplete={autoComplete}
        inputMode={type === 'email' ? 'email' : undefined}
        placeholder={f[k].placeholder}
        value={form[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!errors[k] || undefined}
        aria-describedby={describedBy(id(k), undefined, errors[k])}
      />
    </Field>
  );

  return (
    <form noValidate onSubmit={submit} className="flex w-full flex-1 flex-col pt-8 lg:pt-10">
      <p className="ds-t-12 ds-c-3 ds-num">{copy.step}</p>
      <span className="ds-bar ds-sm mt-2" aria-hidden="true">
        <i style={{ width: '33.4%' }} />
      </span>

      <div className="my-auto animate-[rise_.4s_var(--ease)_both] py-8 lg:py-10">
        <Heading as="h1" look="page">
          {copy.heading}
        </Heading>
        <p className="ds-t-14 ds-c-2 mt-2">{copy.body}</p>

        <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
          <legend className="ds-t-12 ds-w-500 ds-c-3 mb-3">{copy.detailsTitle}</legend>
          {text('firstName', 'text', 'given-name')}
          {text('lastName', 'text', 'family-name')}
          <div className="sm:col-span-2">{text('email', 'email', 'email')}</div>
          <Field
            id={id('country')}
            label={f.country.label}
            error={errors.country}
            isRequired
            isCompact
            className="sm:col-span-2"
          >
            <SelectInput
              id={id('country')}
              scale="md"
              autoComplete="country"
              placeholder={f.country.placeholder}
              options={countries}
              value={form.country}
              onChange={(e) => setCountry(e.target.value)}
              aria-invalid={!!errors.country || undefined}
              aria-describedby={describedBy(id('country'), undefined, errors.country)}
            />
          </Field>
          <Field
            id={id('phone')}
            label={f.phone.label}
            hint={f.phone.hint}
            error={errors.phone}
            isRequired
            isCompact
            className="sm:col-span-2"
          >
            <PhoneInput
              id={id('phone')}
              value={form.phone}
              onChange={(v) => set('phone', v)}
              codes={diallingCodes}
              codeLabel={f.phone.codeLabel}
              defaultCode={code}
              placeholder={f.phone.placeholder}
              describedBy={describedBy(id('phone'), f.phone.hint, errors.phone)}
            />
          </Field>
        </fieldset>

        <fieldset className="border-line-2 mt-8 flex flex-col gap-3 border-t pt-6">
          <legend className="sr-only">{copy.privacyTitle}</legend>
          <p className="ds-t-12 ds-w-500 ds-c-3" aria-hidden="true">
            {copy.privacyTitle}
          </p>
          <Checkbox
            id={id('hasConsent')}
            checked={form.hasConsent}
            onChange={(e) => set('hasConsent', e.target.checked)}
            aria-invalid={!!errors.hasConsent || undefined}
            aria-describedby={errors.hasConsent ? `${id('hasConsent')}-error` : undefined}
            labelClassName="ds-t-14 items-start text-left"
            label={
              <>
                {copy.consentBefore}{' '}
                <Link href={copy.privacy.href} className="ds-link ds-ink" target="_blank">
                  {copy.privacy.label}
                </Link>
                .
              </>
            }
          />
          {errors.hasConsent && (
            <p id={`${id('hasConsent')}-error`} className="ds-f-error">
              <Icon name="i-warning-circle" className="ds-ico" />
              {errors.hasConsent}
            </p>
          )}
          <Checkbox
            checked={form.hasMarketing}
            onChange={(e) => set('hasMarketing', e.target.checked)}
            labelClassName="ds-t-14 items-start text-left"
            label={copy.marketing}
          />
        </fieldset>

        {Object.values(errors).some(Boolean) && (
          <p role="alert" className="ds-f-error mt-6">
            <Icon name="i-warning-circle" className="ds-ico" />
            {copy.errorSummary}
          </p>
        )}
        <p className="ds-t-12 ds-c-3 mt-6 flex items-center gap-1.5">
          <Icon name="i-lock-simple" className="ds-ico text-g-700 text-[14px]" />
          {copy.confidential}
        </p>
        <p className="ds-t-12 ds-c-3 mt-2">{copy.loginNote}</p>
      </div>

      <div className="bg-page/90 border-line-2 sticky bottom-0 -mx-4 flex items-center justify-between gap-3 border-t px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-6 lg:backdrop-blur-none">
        <Button variant="ghost" size="lg" onClick={onBack}>
          <Icon name="i-caret-left" className="ds-ico" />
          {requestCoaching.nav.back}
        </Button>
        <Button type="submit" size="lg" className="min-w-[160px]">
          <span className="grid size-6 place-items-center rounded-[6px] bg-white">
            <ZohoMark className="size-4" />
          </span>
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}
