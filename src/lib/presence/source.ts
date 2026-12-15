import type { ParticipantId, PilotState } from "./types";

/**
 * The one seam between the screens and wherever presence comes from.
 *
 * Today: the in-memory demo source (demo-source.ts).
 * Later: a source that reads the authenticated presence feed that the club's presence
 * collector pushes out (outbound only: nothing connects into the club) and maps it to
 * PilotState. Screens only use this interface, so swapping
 * the export in ./index.ts is the whole change on the front end.
 */
export interface PresenceSource {
  getState(): PilotState;
  /** State used while the page is rendered on the server (no live reading yet). */
  getInitialState(): PilotState;
  subscribe(listener: () => void): () => void;
  /** Begin reading (demo: stamp the first reading; real: start polling). */
  start(): void;
  /** Pilot admin: withdraw a participant and remove phone and page access. */
  withdraw(id: ParticipantId): void;
}

/** Only the demo source can fake arrivals. The real page has no such action. */
export interface DemoControls {
  simulate(id: ParticipantId, present: boolean): void;
  everyoneLeaves(): void;
  reset(): void;
}
