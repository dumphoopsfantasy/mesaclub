import type { Enrollment, Participant, ParticipantId, PilotState } from "./types";

/** Opt-in only: presence is shared only with signed consent and an enrolled phone. */
export function isShareable(enrollment: Enrollment | undefined): boolean {
  return enrollment?.consent === "signed" && enrollment.phoneEnrolled;
}

export function findEnrollment(state: PilotState, id: ParticipantId): Enrollment | undefined {
  return state.enrollments.find((e) => e.participantId === id);
}

/** Current presence only: the participants to show as "Here now". */
export function whoIsHere(state: PilotState): Participant[] {
  return state.participants.filter(
    (p) => state.presence.presentIds.includes(p.id) && isShareable(findEnrollment(state, p.id)),
  );
}

/** Applies a new reading for one phone. Phones without consent are ignored. */
export function setPresent(
  state: PilotState,
  id: ParticipantId,
  present: boolean,
  nowIso: string,
): PilotState {
  if (!isShareable(findEnrollment(state, id))) return state;
  const others = state.presence.presentIds.filter((p) => p !== id);
  const wasPresent = others.length !== state.presence.presentIds.length;
  return {
    ...state,
    enrollments: state.enrollments.map((e) =>
      e.participantId === id && wasPresent && !present ? { ...e, lastSeenAt: nowIso } : e,
    ),
    presence: {
      ...state.presence,
      presentIds: present ? [...others, id] : others,
      updatedAt: nowIso,
    },
  };
}

/** Withdrawal removes the phone, the page access, the admin record and current presence. */
export function withdraw(state: PilotState, id: ParticipantId, nowIso: string): PilotState {
  return {
    ...state,
    enrollments: state.enrollments.map((e) =>
      e.participantId === id
        ? { ...e, consent: "withdrawn", phoneEnrolled: false, pageAccess: false, lastSeenAt: null }
        : e,
    ),
    presence: {
      ...state.presence,
      presentIds: state.presence.presentIds.filter((p) => p !== id),
      updatedAt: nowIso,
    },
  };
}
