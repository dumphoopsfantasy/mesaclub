import { createFileRoute } from "@tanstack/react-router";

import { BigButton, DemoBanner, Page } from "@/components/club/ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { demoControls, presenceSource, usePilotState, type Enrollment } from "@/lib/presence";

const TITLE = "Pilot Admin — MesaClub";
const DESCRIPTION =
  "Mock roster for the presence pilot: consent, phone enrollment, page access and withdrawal. Sample data only.";

export const Route = createFileRoute("/admin")({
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
  component: AdminPage,
});

const consentLabel: Record<Enrollment["consent"], string> = {
  signed: "Signed (written)",
  pending: "Not signed yet",
  withdrawn: "Withdrawn",
};

function formatLastSeen(iso: string | null): string {
  if (!iso) return "No record";
  const date = new Date(iso);
  const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const today = date.toDateString() === new Date().toDateString();
  return today ? `Today, ${time}` : `${date.toLocaleDateString()}, ${time}`;
}

function Fact({ label, value, good }: { label: string; value: string; good: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border py-2.5">
      <dt className="text-lg text-muted-foreground">{label}</dt>
      <dd
        className={
          good
            ? "rounded-full bg-primary px-4 py-1 text-right text-lg font-bold text-primary-foreground"
            : "rounded-full bg-secondary px-4 py-1 text-right text-lg font-bold text-secondary-foreground"
        }
      >
        {value}
      </dd>
    </div>
  );
}

function AdminPage() {
  const state = usePilotState();

  return (
    <Page
      title="Pilot Admin"
      intro="The short list a council volunteer would keep for the pilot: who agreed, whose phone is set up, and who can open the page."
    >
      <DemoBanner>
        Made-up names, not real members. No real tracking is connected, and nothing you do here is saved.
      </DemoBanner>

      <ul className="space-y-4">
        {state.enrollments.map((entry) => {
          const present = state.presence.presentIds.includes(entry.participantId);
          const withdrawn = entry.consent === "withdrawn";
          return (
            <li key={entry.participantId} className="rounded-2xl bg-card p-5 shadow-card">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <h2 className="text-3xl leading-tight">{entry.rosterName}</h2>
                <span className="rounded-full bg-gold px-3 py-0.5 text-base font-bold text-gold-foreground uppercase">
                  Sample
                </span>
              </div>
              <dl className="mt-3">
                <Fact
                  label="Consent"
                  value={consentLabel[entry.consent]}
                  good={entry.consent === "signed"}
                />
                <Fact
                  label="Phone enrolled"
                  value={entry.phoneEnrolled ? "Yes" : "No"}
                  good={entry.phoneEnrolled}
                />
                <Fact
                  label="Page access"
                  value={entry.pageAccess ? "Active" : "None"}
                  good={entry.pageAccess}
                />
                <Fact
                  label="Last seen"
                  value={present ? "Here now" : formatLastSeen(entry.lastSeenAt)}
                  good={present}
                />
              </dl>

              <div className="mt-4">
                {withdrawn ? (
                  <p className="rounded-xl bg-muted px-4 py-3 text-lg font-semibold">
                    Withdrawn. Phone and page access have been removed.
                  </p>
                ) : (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <BigButton tone="danger">Withdraw {entry.rosterName}</BigButton>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="w-[calc(100%_-_2rem)] rounded-2xl">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-2xl font-extrabold">
                          Withdraw {entry.rosterName}?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-lg text-foreground">
                          Their phone is removed from the pilot Wi-Fi list, their page access is
                          turned off, and their name stops appearing for others. In this demo
                          nothing real happens.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter className="gap-3 sm:space-x-0">
                        <AlertDialogCancel className="min-h-14 rounded-full border-2 border-primary text-lg font-bold text-primary">
                          Keep in pilot
                        </AlertDialogCancel>
                        <AlertDialogAction
                          className="min-h-14 rounded-full bg-destructive text-lg font-bold text-destructive-foreground hover:bg-destructive/90"
                          onClick={() => presenceSource.withdraw(entry.participantId)}
                        >
                          Yes, withdraw
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="text-center text-lg text-muted-foreground">
        "Last seen" is for the pilot volunteer only, to check that a phone is working. Participants
        never see it, and no list of arrivals or departures is kept.
      </p>

      {demoControls && (
        <BigButton tone="gold" onClick={() => demoControls?.reset()}>
          Reset sample data
        </BigButton>
      )}
    </Page>
  );
}
