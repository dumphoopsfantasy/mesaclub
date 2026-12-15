import { createFileRoute } from "@tanstack/react-router";

import * as Dialog from "@radix-ui/react-alert-dialog";
import { useEffect, useRef, useState } from "react";

import { BigButton, Card, DemoBanner, Page } from "@/components/club/ui";
import { useT } from "@/lib/i18n";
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

/** What each action does. Its wording, which names the person, is in src/lib/i18n. */
const runAction: Record<ActionKind, (id: ParticipantId) => void> = {
  revoke: (id) => presenceSource.revokePageAccess(id),
  withdraw: (id) => presenceSource.withdraw(id),
  remove: (id) => presenceSource.remove(id),
};

function availableActions(entry: Enrollment): ActionKind[] {
  const list: ActionKind[] = [];
  if (entry.pageAccess) list.push("revoke");
  if (entry.consent === "signed") list.push("withdraw");
  list.push("remove");
  return list;
}

type Pending = { kind: ActionKind; id: ParticipantId; name: string };
type Result = { kind: ActionKind; name: string; undone: boolean };

function AdminPage() {
  const state = usePilotState();
  const { t, locale } = useT();
  const a = t.admin;
  const [pending, setPending] = useState<Pending | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Move focus to the result so it is read out and never lost when a row disappears.
  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const confirm = () => {
    if (!pending) return;
    runAction[pending.kind](pending.id);
    setResult({ kind: pending.kind, name: pending.name, undone: false });
    setPending(null);
  };

  const undo = () => {
    if (!result) return;
    demoControls?.undoAdminAction();
    setResult({ ...result, undone: true });
  };

  const lastSeen = (iso: string | null) => {
    if (!iso) return a.noRecord;
    const date = new Date(iso);
    const time = date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
    return date.toDateString() === new Date().toDateString()
      ? a.today(time)
      : `${date.toLocaleDateString(locale)}, ${time}`;
  };

  return (
    <Page title={a.title} intro={a.intro}>
      <DemoBanner>{a.banner}</DemoBanner>

      {result && (
        <Card className="border-t-8 border-primary text-center">
          <div ref={resultRef} tabIndex={-1} role="status" className="outline-hidden">
            <h2 className="text-2xl">{result.undone ? a.restoredTitle : a.doneTitle}</h2>
            <p className="mt-2 text-lg">
              {result.undone ? a.undone(result.name) : a.actions[result.kind].done(result.name)}
            </p>
          </div>
          <div className="mt-4 grid gap-3">
            {demoControls && !result.undone && (
              <BigButton tone="gold" onClick={undo}>
                {a.undo(result.name)}
              </BigButton>
            )}
            <BigButton tone="outline" onClick={() => setResult(null)}>
              {a.dismiss}
            </BigButton>
          </div>
        </Card>
      )}

      <ul className="space-y-4">
        {state.enrollments.map((entry) => {
          const present = state.presence.presentIds.includes(entry.participantId);
          return (
            <li key={entry.participantId} className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <h2 className="min-w-0 text-3xl leading-tight">{entry.rosterName}</h2>
                <span className="rounded-full bg-gold px-3 py-0.5 text-base font-bold text-gold-foreground uppercase">
                  {a.sample}
                </span>
              </div>
              <dl className="mt-3">
                <Fact
                  label={a.facts.consent}
                  value={a.consentStatus[entry.consent]}
                  good={entry.consent === "signed"}
                />
                <Fact
                  label={a.facts.phone}
                  value={entry.phoneEnrolled ? a.yes : a.no}
                  good={entry.phoneEnrolled}
                />
                <Fact
                  label={a.facts.access}
                  value={entry.pageAccess ? a.active : a.none}
                  good={entry.pageAccess}
                />
                <Fact
                  label={a.facts.lastSeen}
                  value={present ? a.hereNow : lastSeen(entry.lastSeenAt)}
                  good={present}
                />
              </dl>

              <div className="mt-4 grid gap-3">
                {availableActions(entry).map((kind) => (
                  <BigButton
                    key={kind}
                    tone={kind === "revoke" ? "outline" : "danger"}
                    aria-label={a.actionLabel(a.actions[kind].button, entry.rosterName)}
                    onClick={() =>
                      setPending({ kind, id: entry.participantId, name: entry.rosterName })
                    }
                  >
                    {a.actions[kind].button}
                  </BigButton>
                ))}
              </div>
            </li>
          );
        })}
      </ul>

      {state.enrollments.length === 0 && (
        <Card className="text-center">
          <h2 className="text-2xl">{a.emptyTitle}</h2>
          <p className="mt-2 text-lg">{a.emptyText}</p>
        </Card>
      )}

      <p className="text-center text-lg text-muted-foreground">
        {a.note}
      </p>

      {demoControls && (
        <BigButton
          tone="gold"
          onClick={() => {
            demoControls?.reset();
            setResult(null);
          }}
        >
          {t.demo.reset}
        </BigButton>
      )}

      <AlertDialog open={pending !== null} onOpenChange={(open) => !open && setPending(null)}>
        {pending && (
          <AlertDialogContent className="max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] overflow-y-auto rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-2xl font-extrabold">
                {a.actions[pending.kind].title(pending.name)}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-lg text-foreground">
                {a.actions[pending.kind].effect} {a.demoNote}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="gap-3 sm:flex-col sm:space-x-0">
              <Dialog.Cancel asChild>
                <BigButton tone="outline">{a.cancel}</BigButton>
              </Dialog.Cancel>
              <Dialog.Action asChild>
                <BigButton tone="dangerSolid" onClick={confirm}>
                  {a.actions[pending.kind].confirm(pending.name)}
                </BigButton>
              </Dialog.Action>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </Page>
  );
}
