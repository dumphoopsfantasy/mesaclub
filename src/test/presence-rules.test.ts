import { describe, expect, it } from "vitest";

import { setPresent, whoIsHere, withdraw } from "@/lib/presence/rules";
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
});
