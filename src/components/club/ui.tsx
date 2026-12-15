import { Link } from "@tanstack/react-router";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Thin Greek-key line used under the header. Decorative only. */
export function Meander() {
  return (
    <svg aria-hidden="true" className="block h-4 w-full text-gold" role="presentation">
      <defs>
        <pattern id="meander" width="24" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 13 H19 V4 H7 V9 H13 M19 13 H24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill="url(#meander)" />
    </svg>
  );
}

export const APP_NAME = "MesaClub";
export const TAGLINE = "See who's inside before you head over.";
export const CLUB_NAME = "Cultural Center Hrisohorafiton Alexander the Great";

export function ClubHeader({
  title,
  showTagline = false,
  children,
}: {
  title: string;
  showTagline?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-2xl px-5 pt-6 pb-4">
        {children}
        <p className="font-display text-2xl font-bold tracking-wide text-gold">{APP_NAME}</p>
        <h1 className="mt-1 text-4xl leading-tight font-bold">{title}</h1>
        {showTagline && <p className="mt-2 text-xl font-semibold">{TAGLINE}</p>}
        <p className="mt-2 text-base text-primary-foreground/85">{CLUB_NAME}</p>
      </div>
      <Meander />
    </header>
  );
}

export function DemoBanner({ children }: { children: ReactNode }) {
  return (
    <p
      role="note"
      className="rounded-xl border-2 border-gold bg-gold-soft px-4 py-3 text-base font-semibold text-gold-foreground"
    >
      <span className="mr-2 inline-block rounded-md bg-gold px-2 py-0.5 font-bold tracking-wide uppercase">
        Demo data
      </span>
      {children}
    </p>
  );
}

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "outline" | "danger";
};

export function BigButton({ tone = "primary", className, type = "button", ...props }: BigButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-14 w-full items-center justify-center rounded-xl border-2 px-5 py-3 text-lg font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        tone === "primary" &&
          "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        tone === "outline" && "border-primary bg-card text-primary hover:bg-secondary",
        tone === "danger" &&
          "border-destructive bg-card text-destructive hover:bg-destructive hover:text-destructive-foreground",
        className,
      )}
      {...props}
    />
  );
}

const pilotLinks = [
  { to: "/admin", label: "Pilot Admin" },
  { to: "/consent", label: "Consent" },
  { to: "/setup", label: "Setup Checklist" },
  { to: "/architecture", label: "Architecture" },
] as const;

export function PilotNav({ className }: { className?: string }) {
  return (
    <nav aria-label="Pilot team pages" className={className}>
      <ul className="grid grid-cols-2 gap-3">
        {pilotLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex min-h-14 items-center justify-center rounded-xl border-2 border-border bg-card px-3 py-2 text-center text-base font-bold text-primary hover:border-primary"
              activeProps={{
                className: "border-primary bg-primary text-primary-foreground hover:border-primary",
                "aria-current": "page",
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Shared frame for the pilot-team pages (everything except the participant screen). */
export function PilotPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <ClubHeader title={title}>
        <Link
          to="/"
          className="mb-4 inline-flex min-h-12 items-center rounded-lg border-2 border-primary-foreground/60 px-4 text-base font-bold hover:bg-primary-foreground hover:text-primary"
        >
          ← Who's at the Club?
        </Link>
      </ClubHeader>
      <main className="mx-auto max-w-2xl space-y-6 px-5 py-6">
        <PilotNav />
        <p className="text-lg">{intro}</p>
        {children}
      </main>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border-2 border-border bg-card p-5">
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <div className="mt-3 space-y-3 text-lg">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span aria-hidden="true" className="mt-2.5 size-2.5 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
