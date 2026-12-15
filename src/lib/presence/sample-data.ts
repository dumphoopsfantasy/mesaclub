import type { PilotState } from "./types";

/**
 * SAMPLE DATA ONLY. These are made-up names for the prototype.
 * Do not put real member names, phones or addresses in this file.
 */
export const DEMO_CONTROL_IDS = ["george", "nick", "tom"] as const;

export const sampleState: PilotState = {
  participants: [
    { id: "george", firstName: "George", initials: "GP" },
    { id: "nick", firstName: "Nick", initials: "NK" },
    { id: "tom", firstName: "Tom", initials: "TD" },
    { id: "maria", firstName: "Maria", initials: "MA" },
    { id: "costas", firstName: "Costas", initials: "CV" },
  ],
  enrollments: [
    { participantId: "george", rosterName: "George P.", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "nick", rosterName: "Nick K.", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "tom", rosterName: "Tom D.", consent: "signed", phoneEnrolled: true, pageAccess: true, lastSeenAt: null },
    { participantId: "maria", rosterName: "Maria A.", consent: "pending", phoneEnrolled: false, pageAccess: false, lastSeenAt: null },
    { participantId: "costas", rosterName: "Costas V.", consent: "withdrawn", phoneEnrolled: false, pageAccess: false, lastSeenAt: null },
  ],
  presence: { presentIds: ["george", "nick"], updatedAt: null, source: "demo" },
};
