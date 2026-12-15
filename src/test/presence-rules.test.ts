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
import { demoSource } from "@/lib/presence/demo-source";
import { DEMO_CONTROL_IDS, sampleState } from "@/lib/presence/sample-data";

const NOW = "2026-01-01T12:00:00.000Z";
const names = (s: typeof sampleState) => whoIsHere(s).map((p) => p.displayName);

describe("presence pilot rules", () => {
  it("shows only participants who are here right now", () => {
    expect(names(sampleState)).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
    expect(names(setPresent(sampleState, "val", false, NOW))).toEqual(["Pete Sadoros", "Jim Bookis"]);
    expect(names(setPresent(sampleState, "pete", false, NOW))).toEqual(["Jim Bookis", "Val Tomessa"]);
  });

  it("is opt-in only: a phone without signed consent is never shown", () => {
    expect(names(setPresent(sampleState, "maria", true, NOW))).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
    expect(names(setPresent(sampleState, "costas", true, NOW))).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
  });

  it("withdrawal removes presence, phone enrolment, page access and the last-seen record", () => {
    const left = setPresent(sampleState, "pete", false, NOW);
    const after = withdraw(setPresent(left, "pete", true, NOW), "pete", NOW);
    expect(names(after)).toEqual(["Jim Bookis", "Val Tomessa"]);
    expect(after.enrollments.find((e) => e.participantId === "pete")).toMatchObject({
      consent: "withdrawn",
      phoneEnrolled: false,
      pageAccess: false,
      lastSeenAt: null,
    });
    expect(names(setPresent(after, "pete", true, NOW))).toEqual(["Jim Bookis", "Val Tomessa"]);
  });

  it("shows the last reading when offline, and no names while loading or after an error", () => {
    const at = (status: PresenceStatus): PilotState => ({
      ...sampleState,
      presence: { ...sampleState.presence, status },
    });
    const shown = (status: PresenceStatus) => shownParticipants(at(status)).map((p) => p.displayName);
    expect(shown("ok")).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
    expect(shown("stale")).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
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
    expect(names(after)).toEqual(["Pete Sadoros", "Jim Bookis", "Val Tomessa"]);
  });

  it("removing a participant deletes their row and their presence", () => {
    const after = removeParticipant(sampleState, "jim");
    expect(after.enrollments.some((e) => e.participantId === "jim")).toBe(false);
    expect(after.participants.some((p) => p.id === "jim")).toBe(false);
    expect(names(after)).toEqual(["Pete Sadoros", "Val Tomessa"]);
  });
});


describe("demo starting presence", () => {
  it("starts and resets with only Pete, Jim, and Val, and lets the rest be toggled", () => {
    const startingNames = ["Pete Sadoros", "Jim Bookis", "Val Tomessa"];
    expect(names(sampleState)).toEqual(startingNames);
    demoSource.reset();
    expect(names(demoSource.getState())).toEqual(startingNames);
    for (const id of DEMO_CONTROL_IDS.filter((id) => !["pete", "jim", "val"].includes(id))) {
      demoSource.simulate(id, true);
      expect(demoSource.getState().presence.presentIds).toContain(id);
      demoSource.simulate(id, false);
      expect(names(demoSource.getState())).toEqual(startingNames);
    }
    demoSource.everyoneArrives();
    expect(demoSource.getState().presence.presentIds).toHaveLength(DEMO_CONTROL_IDS.length);
    demoSource.reset();
    expect(names(demoSource.getState())).toEqual(startingNames);
  });
});
