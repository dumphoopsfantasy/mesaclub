import { removeParticipant, revokePageAccess, setPresent, withdraw } from "./rules";
import { sampleState } from "./sample-data";
import type { DemoControls, PresenceSource } from "./source";
import type { PilotState, PresenceStatus } from "./types";

// In-memory only: nothing is saved, sent anywhere, or read from a real network.
let state: PilotState = sampleState;
let beforeLastAdminAction: PilotState | null = null;
let started = false;
let retryTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function update(next: PilotState) {
  state = next;
  listeners.forEach((l) => l());
}

const now = () => new Date().toISOString();

function withStatus(base: PilotState, status: PresenceStatus): PilotState {
  return {
    ...base,
    presence: {
      ...base.presence,
      status,
      updatedAt: status === "ok" ? now() : base.presence.updatedAt,
    },
  };
}

function firstReading(base: PilotState): PilotState {
  const fortyMinutesAgo = new Date(Date.now() - 40 * 60_000).toISOString();
  return withStatus(
    {
      ...base,
      enrollments: base.enrollments.map((e) =>
        e.participantId === "val" ? { ...e, lastSeenAt: fortyMinutesAgo } : e,
      ),
    },
    "ok",
  );
}

function adminAction(next: PilotState) {
  beforeLastAdminAction = state;
  update(next);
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
  retry() {
    clearTimeout(retryTimer);
    update(withStatus(state, "loading"));
    retryTimer = setTimeout(() => update(withStatus(state, "ok")), 900);
  },
  withdraw: (id) => adminAction(withdraw(state, id, now())),
  revokePageAccess: (id) => adminAction(revokePageAccess(state, id)),
  remove: (id) => adminAction(removeParticipant(state, id)),
  undoAdminAction() {
    if (!beforeLastAdminAction) return;
    update({
      ...beforeLastAdminAction,
      presence: { ...beforeLastAdminAction.presence, status: state.presence.status },
    });
    beforeLastAdminAction = null;
  },
  simulate(id, present) {
    clearTimeout(retryTimer);
    update(withStatus(setPresent(state, id, present, now()), "ok"));
  },
  everyoneLeaves() {
    clearTimeout(retryTimer);
    const at = now();
    update(
      withStatus(
        state.presence.presentIds.reduce((s, id) => setPresent(s, id, false, at), state),
        "ok",
      ),
    );
  },
  simulateStatus(status) {
    clearTimeout(retryTimer);
    update(withStatus(state, status));
  },
  reset() {
    clearTimeout(retryTimer);
    beforeLastAdminAction = null;
    update(firstReading(sampleState));
  },
};
