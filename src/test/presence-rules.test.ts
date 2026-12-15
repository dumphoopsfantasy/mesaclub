import { describe, expect, it } from "vitest";

import {
  removeParticipant,
  revokePageAccess,
  setPresent,
  shownParticipants,
  whoIsHere,
  withdraw,
} from "@/lib/presence/rules";
import type { PilotState, PresenceStatus } from "@/lib/presence/types";
import { sampleState } from "@/lib/presence/sample-data";

const NOW = "2026-01-01T12:00:00.000Z";
const names = (s: typeof sampleState) => whoIsHere(s).map((p) => p.displayName);

describe("presence pilot rules", () => {
  it("shows only participants who are here right now", () => {
    expect(names(sampleState)).toEqual(["Pete Sadoros", "Jim Bookis"]);
    expect(names(setPresent(sampleState, "val", true, NOW))).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
    expect(names(setPresent(sampleState, "pete", false, NOW))).toEqual(["Jim Bookis"]);
  });

  it("is opt-in only: a phone without signed consent is never shown", () => {
    expect(names(setPresent(sampleState, "maria", true, NOW))).toEqual(["Pete Sadoros", "Jim Bookis"]);
    expect(names(setPresent(sampleState, "costas", true, NOW))).toEqual(["Pete Sadoros", "Jim Bookis"]);
  });

  it("withdrawal removes presence, phone enrolment, page access and the last-seen record", () => {
    const left = setPresent(sampleState, "pete", false, NOW);
    const after = withdraw(setPresent(left, "pete", true, NOW), "pete", NOW);
    expect(names(after)).toEqual(["Jim Bookis"]);
    expect(after.enrollments.find((e) => e.participantId === "pete")).toMatchObject({
      consent: "withdrawn",
      phoneEnrolled: false,
      pageAccess: false,
      lastSeenAt: null,
    });
    expect(names(setPresent(after, "pete", true, NOW))).toEqual(["Jim Bookis"]);
  });

  it("shows the last reading when offline, and no names while loading or after an error", () => {
    const at = (status: PresenceStatus): PilotState => ({
      ...sampleState,
      presence: { ...sampleState.presence, status },
    });
    const shown = (status: PresenceStatus) => shownParticipants(at(status)).map((p) => p.displayName);
    expect(shown("ok")).toEqual(["Pete Sadoros", "Jim Bookis"]);
    expect(shown("stale")).toEqual(["Pete Sadoros", "Jim Bookis"]);
    expect(shown("loading")).toEqual([]);
    expect(shown("error")).toEqual([]);
  });

  it("revoking page access changes nothing but page access", () => {
    const after = revokePageAccess(sampleState, "pete");
    expect(after.enrollments.find((e) => e.participantId === "pete")).toMatchObject({
      consent: "signed",
      phoneEnrolled: true,
      pageAccess: false,
    });
    expect(names(after)).toEqual(["Pete Sadoros", "Jim Bookis"]);
  });

  it("removing a participant deletes their row and their presence", () => {
    const after = removeParticipant(sampleState, "jim");
    expect(after.enrollments.some((e) => e.participantId === "jim")).toBe(false);
    expect(after.participants.some((p) => p.id === "jim")).toBe(false);
    expect(names(after)).toEqual(["Pete Sadoros"]);
  });
});
