import { createFileRoute } from "@tanstack/react-router";
import { CircleAlert, CircleCheck, Flame, LoaderCircle, WifiOff } from "lucide-react";

import { useEffect, useRef, useState, type TouchEvent } from "react";

import { APP_NAME, BigButton, Card, CLUB_NAME, DemoPill, Page } from "@/components/club/ui";
import { useT } from "@/lib/i18n";
import {
  DEMO_CONTROL_IDS,
  demoControls,
  findEnrollment,
  formatTime,
  isJustUpdated,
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

const demoStates: readonly PresenceStatus[] = ["ok", "loading", "stale", "error"];

function Index() {
  const state = usePilotState();
  const { t, locale, lang } = useT();
  const h = t.home;
  const { status } = state.presence;
  const shown = shownParticipants(state);
  const updated = formatTime(state.presence.updatedAt, locale) ?? "";
  const Icon = statusIcon[status];

  // Re-check the clock so "Updated just now" turns into the plain time after a minute.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(timer);
  }, []);
  const updatedText = isJustUpdated(state.presence.updatedAt, Math.max(now, Date.now()))
    ? h.updatedJustNow
    : h.updatedAt(updated);

  const headline = {
    loading: h.headline.loading,
    ok: shown.length === 0 ? h.headline.nobody : h.headline.count(shown.length),
    stale: h.headline.stale,
    error: h.headline.error,
  }[status];

  const detail = {
    loading: h.detailLoading,
    ok: shown.length === 0 ? `${updatedText} ${h.whenEmpty}` : updatedText,
    stale: h.detailStale(updated),
    error: h.detailError,
  }[status];

  const hereLabel = status === "stale" ? h.hereAt(updated) : h.hereNow;

  // Pull down from the top of the page to refresh, like a native phone app.
  const pullStartY = useRef<number | null>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const pullThreshold = 64;
  const pullLabel =
    lang === "el"
      ? refreshing
        ? "Ανανέωση..."
        : pullDistance >= pullThreshold
          ? "Άφησέ το για ανανέωση"
          : "Τράβηξε για ανανέωση"
      : refreshing
        ? "Refreshing..."
        : pullDistance >= pullThreshold
          ? "Release to refresh"
          : "Pull to refresh";

  function onTouchStart(event: TouchEvent) {
    pullStartY.current = window.scrollY <= 0 ? (event.touches[0]?.clientY ?? null) : null;
  }

  function onTouchMove(event: TouchEvent) {
    const touch = event.touches[0];
    if (pullStartY.current === null || refreshing || !touch) return;
    const distance = touch.clientY - pullStartY.current;
    setPullDistance(distance > 0 ? Math.min(distance, 96) : 0);
  }

  function onTouchEnd() {
    if (pullDistance >= pullThreshold && !refreshing) {
      setRefreshing(true);
      presenceSource.retry();
      window.setTimeout(() => {
        setRefreshing(false);
        setPullDistance(0);
      }, 700);
    } else {
      setPullDistance(0);
    }
    pullStartY.current = null;
  }

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      style={{ overscrollBehaviorY: "contain" }}
    >
      {(pullDistance > 8 || refreshing) && (
        <div
          role="status"
          className="pointer-events-none fixed top-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-navy px-4 py-2 text-base font-bold text-navy-foreground shadow-card"
          style={{ opacity: refreshing ? 1 : Math.min(pullDistance / pullThreshold, 1) }}
        >
          <LoaderCircle
            aria-hidden="true"
            className={`size-5 ${refreshing || pullDistance >= pullThreshold ? "animate-spin" : ""}`}
          />
          {pullLabel}
        </div>
      )}
      <Page title={h.title} compact>
      <Card className="border-0 bg-navy p-4 text-center text-navy-foreground shadow-card">
        <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
          <DemoPill /> {h.madeUp}
        </p>
        <div role="status" className="mt-3">
          <span
            aria-hidden="true"
            className="mx-auto flex size-9 items-center justify-center rounded-full bg-gold text-gold-foreground ring-4 ring-navy-foreground/20"
          >
            <Icon className={`size-5 shrink-0 ${status === "loading" ? "animate-spin" : ""}`} />
          </span>
          <h2 className="mt-2 flex flex-wrap items-center justify-center gap-2 text-2xl leading-tight font-extrabold text-navy-foreground">
            <span>{headline}</span>
            {status === "ok" && shown.length >= 5 && (
              <span
                role="img"
                aria-label={lang === "el" ? "Πολύς κόσμος" : "Busy night"}
                title={lang === "el" ? "Πολύς κόσμος" : "Busy night"}
                className="inline-flex size-9 items-center justify-center rounded-full bg-gold text-gold-foreground ring-4 ring-navy-foreground/20"
              >
                <Flame aria-hidden="true" className="size-5" />
              </span>
            )}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm font-semibold text-navy-foreground/90 min-[360px]:text-base">
            {detail}
          </p>
        </div>
        {(status === "stale" || status === "error") && (
          <BigButton className="mt-4" onClick={() => presenceSource.retry()}>
            {h.retry}
          </BigButton>
        )}
      </Card>

      {shown.length > 0 && (
        <ul aria-label={hereLabel} className="space-y-3">
          {shown.map((person) => (
            <li key={person.id}>
              <Card className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-l-8 border-l-gold p-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-extrabold text-primary-foreground ring-4 ring-gold"
                >
                  {person.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-lg leading-tight font-extrabold text-primary">
                    {person.displayName}
                  </span>
                  <span
                    className={`mt-1 inline-flex items-center gap-1.5 rounded-3xl bg-gold px-2.5 py-0.5 text-[13px] leading-snug font-bold text-gold-foreground ${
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
          {h.automatic}
        </p>
      )}

      {demoControls && (
        <section
          aria-labelledby="demo-controls"
          className="space-y-4 rounded-3xl border-2 border-dashed border-primary bg-gold-soft p-5 shadow-card"
        >
          <div className="text-center">
            <h2 id="demo-controls" className="text-2xl">
              {h.controls.title}
            </h2>
            <p className="mt-1 text-lg">
              {h.controls.intro}
            </p>
          </div>

          <h3 className="text-xl">{h.controls.people}</h3>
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
                      ? h.controls.withdrawn(person.displayName)
                      : present
                        ? h.controls.leaving(person.displayName)
                        : h.controls.arriving(person.displayName)}
                  </BigButton>
                </li>
              );
            })}
          </ul>
          <BigButton tone="gold" onClick={() => demoControls?.everyoneArrives()}>
            {h.controls.everyoneArrives}
          </BigButton>
          <BigButton tone="outline" onClick={() => demoControls?.everyoneLeaves()}>
            {h.controls.everyoneLeaves}
          </BigButton>

          <h3 className="text-xl">{h.controls.states}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {demoStates.map((item) => (
              <li key={item}>
                <BigButton
                  tone="outline"
                  aria-pressed={status === item}
                  className="aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-navy-foreground"
                  onClick={() => demoControls?.simulateStatus(item)}
                >
                  {h.controls.stateLabels[item]}
                </BigButton>
              </li>
            ))}
          </ul>

          <BigButton tone="gold" onClick={() => demoControls?.reset()}>
            {t.demo.reset}
          </BigButton>
        </section>
      )}

      <footer className="text-center text-base text-muted-foreground">
        <p className="font-semibold">
          {APP_NAME}. {t.tagline}
        </p>
        <p className="mt-1">
          {h.footerBeforeClub} <span lang="en">{CLUB_NAME}</span>
          {h.footerAfterClub}
        </p>
      </footer>
      </Page>
    </div>
  );
}
