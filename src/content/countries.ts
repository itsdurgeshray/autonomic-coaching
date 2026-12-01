/**
 * Countries of residence for Request Coaching, with the dialling code that fills the mobile number
 * and the number to call for an ambulance or medical emergency (shown when an assessment pauses for safety).
 */
export const countries = [
  { value: 'AU', label: 'Australia', code: '+61', emergency: '000' },
  { value: 'AT', label: 'Austria', code: '+43', emergency: '112' },
  { value: 'BH', label: 'Bahrain', code: '+973', emergency: '999' },
  { value: 'BE', label: 'Belgium', code: '+32', emergency: '112' },
  { value: 'BW', label: 'Botswana', code: '+267', emergency: '997' },
  { value: 'BR', label: 'Brazil', code: '+55', emergency: '192' },
  { value: 'CA', label: 'Canada', code: '+1', emergency: '911' },
  { value: 'CN', label: 'China', code: '+86', emergency: '120' },
  { value: 'DK', label: 'Denmark', code: '+45', emergency: '112' },
  { value: 'EG', label: 'Egypt', code: '+20', emergency: '123' },
  { value: 'FI', label: 'Finland', code: '+358', emergency: '112' },
  { value: 'FR', label: 'France', code: '+33', emergency: '112' },
  { value: 'DE', label: 'Germany', code: '+49', emergency: '112' },
  { value: 'GR', label: 'Greece', code: '+30', emergency: '112' },
  { value: 'HK', label: 'Hong Kong', code: '+852', emergency: '999' },
  { value: 'IN', label: 'India', code: '+91', emergency: '112' },
  { value: 'IE', label: 'Ireland', code: '+353', emergency: '112' },
  { value: 'IL', label: 'Israel', code: '+972', emergency: '101' },
  { value: 'IT', label: 'Italy', code: '+39', emergency: '112' },
  { value: 'JP', label: 'Japan', code: '+81', emergency: '119' },
  { value: 'KE', label: 'Kenya', code: '+254', emergency: '999' },
  { value: 'KW', label: 'Kuwait', code: '+965', emergency: '112' },
  { value: 'LU', label: 'Luxembourg', code: '+352', emergency: '112' },
  { value: 'MY', label: 'Malaysia', code: '+60', emergency: '999' },
  { value: 'MU', label: 'Mauritius', code: '+230', emergency: '114' },
  { value: 'MX', label: 'Mexico', code: '+52', emergency: '911' },
  { value: 'MC', label: 'Monaco', code: '+377', emergency: '112' },
  { value: 'NA', label: 'Namibia', code: '+264', emergency: '112' },
  { value: 'NL', label: 'Netherlands', code: '+31', emergency: '112' },
  { value: 'NZ', label: 'New Zealand', code: '+64', emergency: '111' },
  { value: 'NG', label: 'Nigeria', code: '+234', emergency: '112' },
  { value: 'NO', label: 'Norway', code: '+47', emergency: '113' },
  { value: 'OM', label: 'Oman', code: '+968', emergency: '9999' },
  { value: 'PT', label: 'Portugal', code: '+351', emergency: '112' },
  { value: 'QA', label: 'Qatar', code: '+974', emergency: '999' },
  { value: 'SA', label: 'Saudi Arabia', code: '+966', emergency: '997' },
  { value: 'SG', label: 'Singapore', code: '+65', emergency: '995' },
  { value: 'ZA', label: 'South Africa', code: '+27', emergency: '10177' },
  { value: 'KR', label: 'South Korea', code: '+82', emergency: '119' },
  { value: 'ES', label: 'Spain', code: '+34', emergency: '112' },
  { value: 'SE', label: 'Sweden', code: '+46', emergency: '112' },
  { value: 'CH', label: 'Switzerland', code: '+41', emergency: '144' },
  { value: 'TH', label: 'Thailand', code: '+66', emergency: '1669' },
  { value: 'AE', label: 'United Arab Emirates', code: '+971', emergency: '998' },
  { value: 'GB', label: 'United Kingdom', code: '+44', emergency: '999' },
  { value: 'US', label: 'United States', code: '+1', emergency: '911' },
  { value: 'ZW', label: 'Zimbabwe', code: '+263', emergency: '994' },
] as const;

/** Unique dialling codes for the code picker beside the mobile number */
export const diallingCodes = [...new Set<string>(countries.map((c) => c.code))]
  .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
  .map((code) => ({ code, label: code }));

/** Emergency number for a country code from Request Coaching; 112 works from most mobiles when the country is unknown */
export function emergencyFor(value: string | undefined) {
  const c = countries.find((x) => x.value === value);
  return { number: c?.emergency ?? '112', country: c?.label };
}
