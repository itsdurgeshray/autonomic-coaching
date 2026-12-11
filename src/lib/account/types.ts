export type Session = { email: string; provider: 'zoho'; signedInAt: string };

export type Profile = {
  fullName: string;
  dateOfBirth: string;
  sex: 'female' | 'male' | 'other' | 'prefer-not' | '';
  phone: string;
  heightCm: string;
  weightKg: string;
  conditions: string[];
  /** Given on the questionnaires step: the assessment is educational, not a diagnosis */
  hasEducationalConsent?: boolean;
  /** Given on the questionnaires step: consent to process health information under the Privacy Policy */
  hasDataConsent?: boolean;
};

/**
 * Where a lead is in the Request Coaching flow.
 * questions = Step 1, details = Step 2, readiness = Step 3 (the lead is already saved to the CRM),
 * then qualified or not-ready.
 */
export type IntakeStatus =
  'not-started' | 'questions' | 'details' | 'readiness' | 'qualified' | 'not-ready';

export type IntakeDetails = {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  phone: string;
  hasConsent: boolean;
  hasMarketing: boolean;
};

export type IntakeState = {
  status: IntakeStatus;
  /** Question id to selected option ids. Each answer becomes a tag on the lead's CRM record. */
  answers: Record<string, string[]>;
  /** Free text for "Something else" answers, keyed by question id */
  notes: Record<string, string>;
  details: IntakeDetails | null;
  /** Index of the current screen inside the current step */
  step: number;
  completedAt?: string;
  /** Set when the discovery call is booked through the embedded calendar */
  bookedAt?: string;
  /** Start of the booked discovery call */
  callAt?: string;
  /** Time the call was booked for before the last change */
  previousCallAt?: string;
  /** When the call time was last changed */
  rescheduledAt?: string;
  /** When the call was cancelled */
  callCancelledAt?: string;
};

export type AccountState = {
  session: Session | null;
  profile: Profile | null;
  intake: IntakeState;
};
