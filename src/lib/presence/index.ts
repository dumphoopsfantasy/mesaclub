import { useEffect, useSyncExternalStore } from "react";
import { demoSource } from "./demo-source";
import type { DemoControls, PresenceSource } from "./source";

/** Swap this export for the club-computer feed source when the real pilot starts. */
export const presenceSource: PresenceSource = demoSource;

/** Null once a real source is connected, which hides every demo control. */
export const demoControls: DemoControls | null = demoSource;

export function usePilotState() {
  const state = useSyncExternalStore(
    presenceSource.subscribe,
    presenceSource.getState,
    presenceSource.getInitialState,
  );
  useEffect(() => presenceSource.start(), []);
  return state;
}

export function formatTime(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export * from "./rules";
export * from "./types";
export type { DemoControls, PresenceSource } from "./source";
export { DEMO_CONTROL_IDS } from "./sample-data";
