import type { PilotState } from "./types";

/**
 * SAMPLE DATA ONLY. These are made-up names for the prototype, not real members.
 * Jim Bookis nods to "tsimbouki" and Val Tomessa to "val' to mesa" (put it inside), for MesaClub.
 * Do not put real member names, phones or addresses in this file.
 */
export const DEMO_CONTROL_IDS = ["pete", "jim", "val"] as const;

export const sampleState: PilotState = {
  participants: [
    { id: "pete", displayName: "Pete Sadoros", initials: "PS" },
    { id: "jim", displayName: "Jim Bookis", initials: "JB" },
    { id: "val", displayName: "Val Tomessa", initials: "VT" },
    { id: "maria", displayName: "Maria", initials: "MA" },
    { id: "costas", displayName: "Costas", initials: "CV" },
  ],
  enrollments: [
    { participantId: "pete", rosterName: "Pete Sadoros", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "jim", rosterName: "Jim Bookis", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "val", rosterName: "Val Tomessa", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "maria", rosterName: "Maria A.", consent: "pending", phoneEnrolled: false, pageAccess: false, lastSeenAt: null },
    { participantId: "costas", rosterName: "Costas V.", consent: "withdrawn", phoneEnrolled: false, pageAccess: false, lastSeenAt: null },
  ],
  presence: { status: "loading", presentIds: ["pete", "jim", "val"], updatedAt: null, source: "demo" },
};
