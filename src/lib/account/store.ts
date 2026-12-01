'use client';

import { useSyncExternalStore } from 'react';
import type {
  AccountState,
  IntakeState,
  IntakeStatus,
  Profile,
  Session,
} from '@/lib/account/types';

/* Prototype persistence: one record per browser. Swap these two functions for API calls when the backend exists. */
const KEY = 'ac-account';

export const blankIntake = (): IntakeState => ({
  status: 'not-started',
  answers: {},
  notes: {},
  details: null,
  step: 0,
});

const STATUSES: IntakeStatus[] = [
  'not-started',
  'questions',
  'details',
  'readiness',
  'qualified',
  'not-ready',
];

/** Records saved by the old fit check have other statuses and answer ids, so they start the new form fresh */
function readIntake(raw: Partial<IntakeState> | undefined): IntakeState {
  if (!raw || !STATUSES.includes(raw.status as IntakeStatus)) return blankIntake();
  return { ...blankIntake(), ...raw };
}
const blank = (): AccountState => ({ session: null, profile: null, intake: blankIntake() });

let state: AccountState = blank();
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw) as AccountState;
      state = { ...blank(), ...saved, intake: readIntake(saved.intake) };
    }
  } catch {
    state = blank();
  }
}

function commit(next: AccountState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage can be unavailable in private windows; the session still works until reload */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

const SERVER: AccountState & { isReady: false } = { ...blank(), isReady: false };
let snapshot: AccountState & { isReady: boolean } = { ...state, isReady: false };
function getSnapshot() {
  load();
  if (
    snapshot.session !== state.session ||
    snapshot.profile !== state.profile ||
    snapshot.intake !== state.intake ||
    !snapshot.isReady
  ) {
    snapshot = { ...state, isReady: true };
  }
  return snapshot;
}

/** Account state for client components. isReady is false during server render and the first paint. */
export function useAccount() {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
}

export const accountActions = {
  /** The Step 2 details seed the profile, so a qualified lead goes straight to booking after login */
  signIn(session: Session) {
    const d = state.intake.details;
    const profile: Profile | null =
      state.profile ??
      (d
        ? {
            fullName: `${d.firstName} ${d.lastName}`.trim(),
            dateOfBirth: '',
            sex: '',
            phone: d.phone,
            heightCm: '',
            weightKg: '',
            conditions: [],
          }
        : null);
    commit({ ...state, session, profile });
  },
  signOut() {
    commit({ ...state, session: null });
  },
  saveProfile(profile: Profile) {
    commit({ ...state, profile });
  },
  saveIntake(patch: Partial<IntakeState>) {
    commit({ ...state, intake: { ...state.intake, ...patch } });
  },
  /** Starts the request again but keeps the saved contact details */
  restartIntake() {
    commit({ ...state, intake: { ...blankIntake(), details: state.intake.details } });
  },
};

/** Both assessment consents, given on the questionnaires step */
export const hasAssessmentConsent = (p: Profile | null) =>
  !!p?.hasEducationalConsent && !!p?.hasDataConsent;

/** Where a signed-in person should land next */
export function nextRoute(s: AccountState): string {
  if (!s.session) return '/login';
  if (s.intake.status !== 'qualified') return '/request-coaching';
  return '/account';
}
