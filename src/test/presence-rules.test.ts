import { describe, expect, it } from "vitest";

import { setPresent, whoIsHere, withdraw } from "@/lib/presence/rules";
import { sampleState } from "@/lib/presence/sample-data";

const NOW = "2026-01-01T12:00:00.000Z";
const names = (s: typeof sampleState) => whoIsHere(s).map((p) => p.firstName);

describe("presence pilot rules", () => {
  it("shows only participants who are here right now", () => {
    expect(names(sampleState)).toEqual(["George", "Nick"]);
    expect(names(setPresent(sampleState, "tom", true, NOW))).toEqual(["George", "Nick", "Tom"]);
    expect(names(setPresent(sampleState, "george", false, NOW))).toEqual(["Nick"]);
  });

  it("is opt-in only: a phone without signed consent is never shown", () => {
    expect(names(setPresent(sampleState, "maria", true, NOW))).toEqual(["George", "Nick"]);
    expect(names(setPresent(sampleState, "costas", true, NOW))).toEqual(["George", "Nick"]);
  });

  it("withdrawal removes presence, phone enrolment, page access and the last-seen record", () => {
    const left = setPresent(sampleState, "george", false, NOW);
    const after = withdraw(setPresent(left, "george", true, NOW), "george", NOW);
    expect(names(after)).toEqual(["Nick"]);
    expect(after.enrollments.find((e) => e.participantId === "george")).toMatchObject({
      consent: "withdrawn",
      phoneEnrolled: false,
      pageAccess: false,
      lastSeenAt: null,
    });
    expect(names(setPresent(after, "george", true, NOW))).toEqual(["Nick"]);
  });
});
