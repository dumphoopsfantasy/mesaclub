import { setPresent, withdraw } from "./rules";
import { sampleState } from "./sample-data";
import type { DemoControls, PresenceSource } from "./source";
import type { PilotState } from "./types";

// In-memory only: nothing is saved, sent anywhere, or read from a real network.
let state: PilotState = sampleState;
let started = false;
const listeners = new Set<() => void>();

function update(next: PilotState) {
  state = next;
  listeners.forEach((l) => l());
}

const now = () => new Date().toISOString();

function firstReading(base: PilotState): PilotState {
  const fortyMinutesAgo = new Date(Date.now() - 40 * 60_000).toISOString();
  return {
    ...base,
    enrollments: base.enrollments.map((e) =>
      e.participantId === "tom" ? { ...e, lastSeenAt: fortyMinutesAgo } : e,
    ),
    presence: { ...base.presence, updatedAt: now() },
  };
}

export const demoSource: PresenceSource & DemoControls = {
  getState: () => state,
  getInitialState: () => sampleState,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  start() {
    if (started) return;
    started = true;
    update(firstReading(state));
  },
  withdraw: (id) => update(withdraw(state, id, now())),
  simulate: (id, present) => update(setPresent(state, id, present, now())),
  everyoneLeaves() {
    const at = now();
    update(state.presence.presentIds.reduce((s, id) => setPresent(s, id, false, at), state));
  },
  reset: () => update(firstReading(sampleState)),
};
