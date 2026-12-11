import { consultations, dayTime } from '@/content/portal';
import type { IntakeState } from '@/lib/account/types';
import { useAccount } from '@/lib/account/store';

/** The consultation record that holds the lead's own discovery call */
export const DISCOVERY_ID = 'c-1042';
export const discoveryHref = `/account/consultations/${DISCOVERY_ID}`;
export const MOVED_KEY = 'ac-call-moved';

type Consultation = (typeof consultations)[number];

/** Sample consultations with the discovery call taken from what the person actually booked */
export function withMyCall(intake: IntakeState): Consultation[] {
  return consultations.map((c) => {
    if (c.id !== DISCOVERY_ID) return c;
    const at = intake.callAt;
    const booked = intake.previousCallAt ?? at;
    if (!at && !intake.callCancelledAt) return c;
    const timeline: Consultation['timeline'] = [
      {
        label: 'Consultation booked',
        at: intake.bookedAt ?? c.timeline[0].at,
        note: booked ? `For ${dayTime(booked)}` : undefined,
      },
    ];
    if (intake.rescheduledAt && at)
      timeline.push({
        label: 'Rescheduled by you',
        at: intake.rescheduledAt,
        note: `Moved to ${dayTime(at)}`,
      });
    if (intake.callCancelledAt) {
      timeline.push({ label: 'Cancelled by you', at: intake.callCancelledAt });
      return { ...c, date: at ?? c.date, status: 'Cancelled', timeline };
    }
    timeline.push({ label: 'Discovery call with Justin', note: dayTime(at!) });
    return { ...c, date: at!, status: 'Upcoming', timeline };
  });
}

/** A booked call that has not been cancelled */
export const hasLiveCall = (intake: IntakeState) => !!intake.callAt && !intake.callCancelledAt;

export function useMyConsultations() {
  const { intake } = useAccount();
  return withMyCall(intake);
}
