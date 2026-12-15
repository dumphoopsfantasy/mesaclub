import { createFileRoute } from "@tanstack/react-router";

import * as Dialog from "@radix-ui/react-alert-dialog";
import { useEffect, useRef, useState } from "react";

import { BigButton, Card, DemoBanner, Page } from "@/components/club/ui";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  demoControls,
  presenceSource,
  usePilotState,
  type Enrollment,
  type ParticipantId,
} from "@/lib/presence";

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

type ActionKind = "revoke" | "withdraw" | "remove";

/** Every admin action names the person and what happens, before and after it is done. */
const actions: Record<
  ActionKind,
  {
    button: string;
    title: (name: string) => string;
    effect: string;
    confirm: (name: string) => string;
    done: (name: string) => string;
    run: (id: ParticipantId) => void;
  }
> = {
  revoke: {
    button: "Revoke page access",
    title: (name) => `Revoke page access for ${name}?`,
    effect:
      "They will no longer be able to open the Who's at the Club page. Their consent and phone enrollment stay as they are.",
    confirm: (name) => `Revoke access for ${name}`,
    done: (name) => `Page access is revoked for ${name}. They can no longer open the page.`,
    run: (id) => presenceSource.revokePageAccess(id),
  },
  withdraw: {
    button: "Record withdrawal",
    title: (name) => `Record withdrawal for ${name}?`,
    effect:
      "Their phone is taken off the pilot Wi-Fi list, their page access is turned off, their last-seen record is deleted, and their name stops appearing for others.",
    confirm: (name) => `Record withdrawal for ${name}`,
    done: (name) =>
      `Withdrawal is recorded for ${name}. Their phone and page access are removed and their name no longer appears.`,
    run: (id) => presenceSource.withdraw(id),
  },
  remove: {
    button: "Remove from pilot",
    title: (name) => `Remove ${name} from the pilot?`,
    effect:
      "Their whole row is deleted from the pilot list: consent status, phone enrollment, page access and last-seen record.",
    confirm: (name) => `Remove ${name}`,
    done: (name) => `${name} is removed from the pilot list.`,
    run: (id) => presenceSource.remove(id),
  },
};

function availableActions(entry: Enrollment): ActionKind[] {
  const list: ActionKind[] = [];
  if (entry.pageAccess) list.push("revoke");
  if (entry.consent === "signed") list.push("withdraw");
  list.push("remove");
  return list;
}

type Pending = { kind: ActionKind; id: ParticipantId; name: string };
type Result = { message: string; name: string; undone: boolean };

function AdminPage() {
  const state = usePilotState();
  const [pending, setPending] = useState<Pending | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Move focus to the result so it is read out and never lost when a row disappears.
  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const confirm = () => {
    if (!pending) return;
    const action = actions[pending.kind];
    action.run(pending.id);
    setResult({ message: action.done(pending.name), name: pending.name, undone: false });
    setPending(null);
  };

  const undo = () => {
    if (!result) return;
    demoControls?.undoAdminAction();
    setResult({
      ...result,
      message: `Undone. ${result.name} is restored as before.`,
      undone: true,
    });
  };

  return (
    <Page
      title="Pilot Admin"
      intro="The short list a council volunteer would keep for the pilot: who agreed, whose phone is set up, and who can open the page."
    >
      <DemoBanner>
        Made-up names, not real members. No real tracking is connected, and nothing you do here is
        saved.
      </DemoBanner>

      {result && (
        <Card className="border-t-8 border-primary text-center">
          <div ref={resultRef} tabIndex={-1} role="status" className="outline-hidden">
            <h2 className="text-2xl">{result.undone ? "Restored" : "Done"}</h2>
            <p className="mt-2 text-lg">{result.message}</p>
          </div>
          <div className="mt-4 grid gap-3">
            {demoControls && !result.undone && (
              <BigButton tone="gold" onClick={undo}>
                Undo: restore {result.name}
              </BigButton>
            )}
            <BigButton tone="outline" onClick={() => setResult(null)}>
              Dismiss this message
            </BigButton>
          </div>
        </Card>
      )}

      <ul className="space-y-4">
        {state.enrollments.map((entry) => {
          const present = state.presence.presentIds.includes(entry.participantId);
          return (
            <li key={entry.participantId} className="rounded-2xl bg-card p-5 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <h2 className="min-w-0 text-3xl leading-tight">{entry.rosterName}</h2>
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

              <div className="mt-4 grid gap-3">
                {availableActions(entry).map((kind) => (
                  <BigButton
                    key={kind}
                    tone={kind === "revoke" ? "outline" : "danger"}
                    aria-label={`${actions[kind].button}: ${entry.rosterName}`}
                    onClick={() =>
                      setPending({ kind, id: entry.participantId, name: entry.rosterName })
                    }
                  >
                    {actions[kind].button}
                  </BigButton>
                ))}
              </div>
            </li>
          );
        })}
      </ul>

      {state.enrollments.length === 0 && (
        <Card className="text-center">
          <h2 className="text-2xl">No one is in the pilot list</h2>
          <p className="mt-2 text-lg">Reset the sample data to bring the made-up names back.</p>
        </Card>
      )}

      <p className="text-center text-lg text-muted-foreground">
        "Last seen" is for the pilot volunteer only, to check that a phone is working. Participants
        never see it, and no list of arrivals or departures is kept.
      </p>

      {demoControls && (
        <BigButton
          tone="gold"
          onClick={() => {
            demoControls?.reset();
            setResult(null);
          }}
        >
          Reset sample data
        </BigButton>
      )}

      <AlertDialog open={pending !== null} onOpenChange={(open) => !open && setPending(null)}>
        {pending && (
          <AlertDialogContent className="max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] overflow-y-auto rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-2xl font-extrabold">
                {actions[pending.kind].title(pending.name)}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-lg text-foreground">
                {actions[pending.kind].effect} This is a demo: nothing real happens.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="gap-3 sm:flex-col sm:space-x-0">
              <Dialog.Cancel asChild>
                <BigButton tone="outline">Cancel</BigButton>
              </Dialog.Cancel>
              <Dialog.Action asChild>
                <BigButton tone="dangerSolid" onClick={confirm}>
                  {actions[pending.kind].confirm(pending.name)}
                </BigButton>
              </Dialog.Action>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </Page>
  );
}
