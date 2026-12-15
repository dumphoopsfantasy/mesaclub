import { createFileRoute } from "@tanstack/react-router";
import { CircleAlert, CircleCheck, LoaderCircle, WifiOff } from "lucide-react";

import { BigButton, Card, CLUB_NAME, DemoPill, Page, TAGLINE } from "@/components/club/ui";
import {
  DEMO_CONTROL_IDS,
  demoControls,
  findEnrollment,
  formatTime,
  isShareable,
  presenceSource,
  shownParticipants,
  usePilotState,
  type PresenceStatus,
} from "@/lib/presence";

const TITLE = "Who's at the Club? — MesaClub";
const DESCRIPTION =
  "See who's inside before you head over. Shows which participating members are at the club right now. Demo with sample data.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const statusIcon = {
  loading: LoaderCircle,
  ok: CircleCheck,
  stale: WifiOff,
  error: CircleAlert,
} as const;

const demoStates: readonly { status: PresenceStatus; label: string }[] = [
  { status: "ok", label: "Show normal" },
  { status: "loading", label: "Show loading" },
  { status: "stale", label: "Show offline" },
  { status: "error", label: "Show error" },
];

function Index() {
  const state = usePilotState();
  const { status } = state.presence;
  const shown = shownParticipants(state);
  const updated = formatTime(state.presence.updatedAt);
  const Icon = statusIcon[status];

  const count =
    shown.length === 0
      ? "Nobody is here right now"
      : shown.length === 1
        ? "1 friend is here now"
        : `${shown.length} friends are here now`;

  const headline = {
    loading: "Checking who is here…",
    ok: count,
    stale: "Offline. This may be out of date",
    error: "Could not load who is here",
  }[status];

  const detail = {
    loading: "Asking the club Wi-Fi which enrolled phones are connected. This takes a few seconds.",
    ok:
      shown.length === 0
        ? `Last updated ${updated}. When a friend arrives, their name will appear here.`
        : `Last updated ${updated}.`,
    stale: `Last successful update: ${updated}. The club computer is not answering, so the names below are from then. This page keeps trying by itself. If it stays like this, phone the club before you head over.`,
    error:
      "The club computer did not answer, so there is nothing to show yet. Your phone is fine. Try again, or phone the club before you head over.",
  }[status];

  const hereLabel = status === "stale" ? `Here at ${updated}` : "Here now";

  return (
    <Page title="Who's at the Club?" compact>
      <Card className="border-t-4 border-gold p-4 text-center">
        <p className="text-lg">
          <DemoPill /> Made-up names
        </p>
        <div role="status" className="mt-2">
          <h2 className="flex items-center justify-center gap-2 text-2xl">
            <Icon
              aria-hidden="true"
              className={`size-7 shrink-0 ${status === "loading" ? "animate-spin" : ""}`}
            />
            {headline}
          </h2>
          <p className="mt-1 text-lg">{detail}</p>
        </div>
        {(status === "stale" || status === "error") && (
          <BigButton className="mt-4" onClick={() => presenceSource.retry()}>
            Try again now
          </BigButton>
        )}
      </Card>

      {shown.length > 0 && (
        <ul
          aria-label={status === "stale" ? `Here at ${updated}` : "Here now"}
          className="space-y-3"
        >
          {shown.map((person) => (
            <li key={person.id}>
              <Card className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 p-4 min-[360px]:gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-extrabold min-[360px]:size-20 min-[360px]:text-3xl text-primary-foreground ring-4 ring-gold"
                >
                  {person.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-3xl leading-tight font-extrabold text-primary">
                    {person.displayName}
                  </span>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-2 rounded-3xl bg-gold px-3 py-1 text-lg leading-snug font-bold text-gold-foreground min-[360px]:px-4 min-[360px]:text-xl ${
                      status === "ok" ? "whitespace-nowrap" : ""
                    }`}
                  >
                    <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-primary" />
                    {hereLabel}
                  </span>
                </span>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {status === "ok" && (
        <p className="text-center text-lg text-muted-foreground">
          This page updates by itself. There is nothing to press.
        </p>
      )}

      {demoControls && (
        <section
          aria-labelledby="demo-controls"
          className="space-y-4 rounded-2xl border-2 border-dashed border-primary bg-gold-soft p-5"
        >
          <div className="text-center">
            <h2 id="demo-controls" className="text-2xl">
              Demo controls
            </h2>
            <p className="mt-1 text-lg">
              For testing the prototype only. No real tracking is connected. The real page has no
              buttons: the club Wi-Fi does this automatically.
            </p>
          </div>

          <h3 className="text-xl">Simulate people</h3>
          <ul className="space-y-3">
            {DEMO_CONTROL_IDS.map((id) => {
              const person = state.participants.find((p) => p.id === id);
              const enrollment = findEnrollment(state, id);
              if (!person || !enrollment) return null;
              const canShow = isShareable(enrollment);
              const present = state.presence.presentIds.includes(id);
              return (
                <li key={id}>
                  <BigButton
                    tone={present ? "outline" : "primary"}
                    disabled={!canShow}
                    onClick={() => demoControls?.simulate(id, !present)}
                  >
                    {!canShow
                      ? `${person.displayName} has withdrawn`
                      : present
                        ? `Simulate ${person.displayName} leaving`
                        : `Simulate ${person.displayName} arriving`}
                  </BigButton>
                </li>
              );
            })}
          </ul>
          <BigButton tone="outline" onClick={() => demoControls?.everyoneLeaves()}>
            Simulate everyone leaving
          </BigButton>

          <h3 className="text-xl">Simulate page states</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {demoStates.map((item) => (
              <li key={item.status}>
                <BigButton
                  tone="outline"
                  aria-pressed={status === item.status}
                  className="aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-navy-foreground"
                  onClick={() => demoControls?.simulateStatus(item.status)}
                >
                  {item.label}
                </BigButton>
              </li>
            ))}
          </ul>

          <BigButton tone="gold" onClick={() => demoControls?.reset()}>
            Reset sample data
          </BigButton>
        </section>
      )}

      <footer className="text-center text-base text-muted-foreground">
        <p className="font-semibold">MesaClub. {TAGLINE}</p>
        <p className="mt-1">
          Demo data: every name is made up, not a real member. Prototype for the {CLUB_NAME},
          Worcester, Massachusetts. This list is produced automatically, not written by a person or
          an AI. Not published. No member data is collected.
        </p>
      </footer>
    </Page>
  );
}
