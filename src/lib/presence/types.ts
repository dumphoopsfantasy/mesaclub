/**
 * Presence pilot data model.
 *
 * Participant identity here is deliberately minimal (a pilot id, a first name and
 * initials). It must never carry or link to household, dues or membership records.
 */
export type ParticipantId = string;

/** What other participants are allowed to see about someone. */
export interface Participant {
  id: ParticipantId;
  firstName: string;
  initials: string;
}

export type ConsentStatus = "signed" | "pending" | "withdrawn";

/** Pilot-admin view of one participant. Never shown on the participant page. */
export interface Enrollment {
  participantId: ParticipantId;
  /** Name as written on the consent form (sample names only in this prototype). */
  rosterName: string;
  consent: ConsentStatus;
  phoneEnrolled: boolean;
  pageAccess: boolean;
  /** Admin-only troubleshooting value. Participants never see it. */
  lastSeenAt: string | null;
}

/** The only thing the participant page needs: who is here at this moment. */
export interface PresenceSnapshot {
  presentIds: readonly ParticipantId[];
  /** ISO time of the last reading, or null before the first one. */
  updatedAt: string | null;
  source: "demo" | "club-computer";
}

export interface PilotState {
  participants: readonly Participant[];
  enrollments: readonly Enrollment[];
  presence: PresenceSnapshot;
}
