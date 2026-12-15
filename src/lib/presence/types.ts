/**
 * Presence pilot data model.
 *
 * Participant identity here is deliberately minimal (a pilot id, a display name and
 * initials). It must never carry or link to household, dues or membership records.
 */
export type ParticipantId = string;

/** What other participants are allowed to see about someone. */
export interface Participant {
  id: ParticipantId;
  /** The name shown on the page. First name in the real pilot; sample data uses full made-up names. */
  displayName: string;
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

/**
 * loading: no reading yet. ok: reading is current. stale: the club cannot be reached, the
 * last successful reading is still shown. error: no reading could be loaded at all.
 */
export type PresenceStatus = "loading" | "ok" | "stale" | "error";

/** The only thing the participant page needs: who is here at this moment. */
export interface PresenceSnapshot {
  status: PresenceStatus;
  presentIds: readonly ParticipantId[];
  /** ISO time of the last successful reading, or null before the first one. */
  updatedAt: string | null;
  source: "demo" | "club-computer";
}

export interface PilotState {
  participants: readonly Participant[];
  enrollments: readonly Enrollment[];
  presence: PresenceSnapshot;
}
