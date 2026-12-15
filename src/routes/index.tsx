import { createFileRoute } from "@tanstack/react-router";

import { BigButton, Card, CLUB_NAME, DemoBanner, Page, TAGLINE } from "@/components/club/ui";
import {
  DEMO_CONTROL_IDS,
  demoControls,
  findEnrollment,
  formatTime,
  isShareable,
  usePilotState,
  whoIsHere,
} from "@/lib/presence";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Who's at the Club? — MesaClub" },
      {
        name: "description",
        content:
          "See who's inside before you head over. Shows which participating members are at the club right now. Demo with sample data.",
      },
      { property: "og:title", content: "Who's at the Club? — MesaClub" },
      {
        property: "og:description",
        content:
          "See who's inside before you head over. Shows which participating members are at the club right now. Demo with sample data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const state = usePilotState();
  const here = whoIsHere(state);
  const updated = formatTime(state.presence.updatedAt);

  return (
    <Page
      title="Who's at the Club?"
      intro={<p>{TAGLINE}</p>}
    >
      <DemoBanner>Made-up names, not real members.</DemoBanner>

      <section aria-live="polite" aria-label="Here now" className="space-y-3">
        {here.length === 0 ? (
          <Card className="px-5 py-10 text-center">
            <h2 className="text-3xl">Nobody is here right now</h2>
            <p className="mt-3 text-xl text-muted-foreground">
              When a friend arrives, their name will appear here.
            </p>
          </Card>
        ) : (
          <>
            <h2 className="text-center text-2xl">
              {here.length === 1 ? "1 friend is here now" : `${here.length} friends are here now`}
            </h2>
            <ul className="space-y-3">
              {here.map((person) => (
                <li key={person.id}>
                  <Card className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-4">
                    <span
                      aria-hidden="true"
                      className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary text-3xl font-extrabold text-primary-foreground ring-4 ring-gold"
                    >
                      {person.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-3xl leading-tight font-extrabold text-primary">
                        {person.displayName}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1 text-xl font-bold text-gold-foreground">
                        <span aria-hidden="true" className="size-3 rounded-full bg-primary" />
                        Here now
                      </span>
                    </span>
                  </Card>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <div className="text-center text-lg">
        <p className="font-bold text-primary">Last updated: {updated ?? "just a moment…"}</p>
        <p className="text-muted-foreground">
          This page updates by itself. There is nothing to press.
        </p>
      </div>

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
          <ul className="space-y-3">
            {DEMO_CONTROL_IDS.map((id) => {
              const person = state.participants.find((p) => p.id === id);
              if (!person) return null;
              const canShow = isShareable(findEnrollment(state, id));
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
          <div className="grid gap-3">
            <BigButton tone="outline" onClick={() => demoControls?.everyoneLeaves()}>
              Simulate everyone leaving
            </BigButton>
            <BigButton tone="gold" onClick={() => demoControls?.reset()}>
              Reset sample data
            </BigButton>
          </div>
        </section>
      )}

      <p className="text-center text-base text-muted-foreground">
        MesaClub prototype for the {CLUB_NAME}, Worcester, Massachusetts. Not published. No member
        data is collected.
      </p>
    </Page>
  );
}
