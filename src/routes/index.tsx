import { createFileRoute } from "@tanstack/react-router";

import { BigButton, ClubHeader, DemoBanner, PilotNav } from "@/components/club/ui";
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
    <div className="min-h-screen bg-background">
      <ClubHeader title="Who's at the Club?" showTagline />

      <main className="mx-auto max-w-2xl space-y-6 px-5 py-6">
        <DemoBanner>Sample names only. No real tracking is connected.</DemoBanner>

        <section aria-live="polite" aria-label="Here now" className="space-y-4">
          {here.length === 0 ? (
            <div className="rounded-2xl border-2 border-border bg-card px-5 py-10 text-center">
              <h2 className="text-3xl font-bold">Nobody is here right now</h2>
              <p className="mt-3 text-xl text-muted-foreground">
                When a friend arrives, their name will appear here.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold">
                {here.length === 1 ? "1 friend is here now" : `${here.length} friends are here now`}
              </h2>
              <ul className="space-y-3">
                {here.map((person) => (
                  <li
                    key={person.id}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-primary bg-card p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary font-display text-3xl font-bold text-primary-foreground"
                    >
                      {person.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display text-4xl font-bold">
                        {person.firstName}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xl font-bold text-gold-foreground">
                        <span aria-hidden="true" className="size-3 rounded-full bg-primary" />
                        Here now
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <div className="rounded-xl bg-muted px-4 py-3 text-lg">
          <p className="font-bold">Last updated: {updated ?? "just a moment…"}</p>
          <p className="text-muted-foreground">
            This page updates by itself. There is nothing to press.
          </p>
        </div>

        {demoControls && (
          <section
            aria-labelledby="demo-controls"
            className="space-y-4 rounded-2xl border-2 border-dashed border-gold-foreground/50 bg-gold-soft p-5"
          >
            <div>
              <h2 id="demo-controls" className="text-2xl font-bold">
                Demo controls
              </h2>
              <p className="mt-1 text-lg">
                For testing the prototype only. The real page has no buttons: the club Wi-Fi does
                this automatically.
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
                      tone="outline"
                      disabled={!canShow}
                      onClick={() => demoControls?.simulate(id, !present)}
                    >
                      {!canShow
                        ? `${person.firstName} has withdrawn`
                        : present
                          ? `Simulate ${person.firstName} leaving`
                          : `Simulate ${person.firstName} arriving`}
                    </BigButton>
                  </li>
                );
              })}
            </ul>
            <div className="grid gap-3 sm:grid-cols-2">
              <BigButton tone="outline" onClick={() => demoControls?.everyoneLeaves()}>
                Simulate everyone leaving
              </BigButton>
              <BigButton tone="outline" onClick={() => demoControls?.reset()}>
                Reset sample data
              </BigButton>
            </div>
          </section>
        )}

        <footer className="space-y-3 border-t-2 border-border pt-6">
          <h2 className="text-xl font-bold">For the pilot team</h2>
          <PilotNav />
          <p className="text-base text-muted-foreground">
            MesaClub prototype for the Cultural Center Hrisohorafiton Alexander the Great,
            Worcester, Massachusetts. Not published. No member data is collected.
          </p>
        </footer>
      </main>
    </div>
  );
}
