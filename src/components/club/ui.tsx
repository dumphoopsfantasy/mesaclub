import { Link } from "@tanstack/react-router";
import { ClipboardList, FileText, ListChecks, Users, Workflow } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export const APP_NAME = "MesaClub";
export const TAGLINE = "See who's inside before you head over.";
export const CLUB_NAME = "Cultural Center Hrisohorafiton Alexander the Great";
/** The club's Alexander the Great emblem, as used on hrisoclub.com. See README "Club icon". */
export const CLUB_ICON_SRC = "/hrisoclub-icon.svg";

const navItems = [
  { to: "/", short: "Here", label: "Who's here", icon: Users, exact: true },
  { to: "/admin", short: "Admin", label: "Pilot Admin", icon: ClipboardList, exact: false },
  { to: "/consent", short: "Consent", label: "Consent", icon: FileText, exact: false },
  { to: "/setup", short: "Setup", label: "Setup Checklist", icon: ListChecks, exact: false },
  { to: "/architecture", short: "Plan", label: "Architecture", icon: Workflow, exact: false },
] as const;

/**
 * Navy top bar, navigation and the single <main>. Navigation sits at the bottom within thumb
 * reach on phones and moves to the side from tablet width up. Solid surfaces only.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-gold focus-visible:px-5 focus-visible:py-3 focus-visible:text-lg focus-visible:font-bold focus-visible:text-gold-foreground"
      >
        Skip to content
      </a>

      <header className="on-navy border-b-4 border-gold bg-navy pt-[env(safe-area-inset-top)] text-navy-foreground">
        <div className="flex items-center gap-3 py-3 pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))]">
          <img
            src={CLUB_ICON_SRC}
            alt="Hrisoclub emblem: Alexander the Great in profile"
            width={48}
            height={48}
            className="size-12 shrink-0"
          />
          <Link
            to="/"
            className="flex min-h-12 min-w-0 items-center text-3xl font-extrabold tracking-tight"
          >
            {APP_NAME}
          </Link>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        <nav
          aria-label="Main"
          className="on-navy fixed inset-x-0 bottom-0 z-40 border-t-4 border-gold bg-navy pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-navy-foreground md:static md:w-64 md:shrink-0 md:border-t-0 md:border-r-4 md:pr-0 md:pb-0"
        >
          <div className="md:sticky md:top-0 md:p-3">
            <ul className="grid grid-cols-5 md:grid-cols-1 md:gap-1">
              {navItems.map((item) => (
                <li key={item.to} className="min-w-0">
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.exact }}
                    className="flex min-h-18 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[clamp(0.8rem,4.2vw,1rem)] font-semibold md:min-h-14 md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-4 md:text-lg"
                    activeProps={{
                      className: "bg-gold text-gold-foreground",
                      "aria-current": "page",
                    }}
                  >
                    <item.icon aria-hidden="true" className="size-7 shrink-0" />
                    <span className="md:hidden">{item.short}</span>
                    <span className="hidden md:inline">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="hidden px-4 pt-6 text-base md:block">{TAGLINE}</p>
          </div>
        </nav>

        <main
          id="content"
          tabIndex={-1}
          className="min-w-0 flex-1 pr-[env(safe-area-inset-right)] pb-[calc(6.5rem_+_env(safe-area-inset-bottom))] outline-hidden md:pb-10"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

/** One page: headline, short gray subheading, then stacked cards in a centered column. */
export function Page({
  title,
  intro,
  compact = false,
  children,
}: {
  title: string;
  intro?: ReactNode;
  /** Smaller headline so the answer below it stays on the first screen. */
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-xl px-4 md:max-w-2xl md:px-6",
        compact ? "space-y-4 pt-4" : "space-y-5 pt-6",
      )}
    >
      <div className="text-center">
        <h1
          className={cn("leading-tight", compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl")}
        >
          {title}
        </h1>
        {intro && <div className="mt-2 text-xl text-muted-foreground">{intro}</div>}
      </div>
      {children}
    </div>
  );
}

/** Small always-visible label that this is sample data, never a live reading. */
export function DemoPill() {
  return (
    <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-base font-extrabold tracking-wide text-gold-foreground uppercase">
      Demo data
    </span>
  );
}

export function DemoBanner({ children }: { children: ReactNode }) {
  return (
    <p
      role="note"
      className="rounded-xl bg-gold px-4 py-3 text-center text-lg text-gold-foreground"
    >
      <strong className="font-extrabold tracking-wide uppercase">Demo data.</strong> {children}
    </p>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl bg-card p-5 shadow-card", className)}>{children}</div>;
}

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "gold" | "outline" | "danger" | "dangerSolid";
};

export function BigButton({
  tone = "primary",
  className,
  type = "button",
  ...props
}: BigButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-14 w-full items-center justify-center rounded-full border-2 px-6 py-3 text-center text-lg leading-snug font-bold shadow-card transition-colors disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none",
        tone === "primary" &&
          "border-primary bg-primary text-primary-foreground hover:border-navy hover:bg-navy",
        tone === "gold" && "border-gold bg-gold text-gold-foreground hover:border-navy",
        tone === "outline" && "border-primary bg-card text-primary hover:bg-secondary",
        tone === "dangerSolid" &&
          "border-destructive bg-destructive text-destructive-foreground hover:border-foreground",
        tone === "danger" &&
          "border-destructive bg-card text-destructive hover:bg-destructive hover:text-destructive-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-card">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-lg">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span
            aria-hidden="true"
            className="mt-2.5 size-2.5 rounded-full bg-gold ring-1 ring-primary"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
