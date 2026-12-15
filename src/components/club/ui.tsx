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
  { to: "/", label: "Here", icon: Users, exact: true },
  { to: "/admin", label: "Admin", icon: ClipboardList, exact: false },
  { to: "/consent", label: "Consent", icon: FileText, exact: false },
  { to: "/setup", label: "Setup", icon: ListChecks, exact: false },
  { to: "/architecture", label: "Plan", icon: Workflow, exact: false },
] as const;

/** Navy top bar, page content, and thumb-reach bottom navigation, with iPhone safe areas. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="border-b-4 border-gold bg-navy pt-[env(safe-area-inset-top)] text-navy-foreground">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
          <img
            src={CLUB_ICON_SRC}
            alt="Hrisoclub emblem: Alexander the Great in profile"
            width={48}
            height={48}
            className="size-12 shrink-0"
          />
          <Link to="/" className="min-w-0 truncate text-3xl font-extrabold tracking-tight">
            {APP_NAME}
          </Link>
        </div>
      </header>

      <div className="flex-1 pb-[calc(6.5rem_+_env(safe-area-inset-bottom))]">{children}</div>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-gold bg-navy pb-[env(safe-area-inset-bottom)] text-navy-foreground"
      >
        <ul className="mx-auto grid max-w-xl grid-cols-5">
          {navItems.map((item) => (
            <li key={item.to} className="min-w-0">
              <Link
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="flex min-h-18 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[clamp(0.8rem,4.2vw,1rem)] font-semibold"
                activeProps={{ className: "bg-gold text-gold-foreground", "aria-current": "page" }}
              >
                <item.icon aria-hidden="true" className="size-7" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Centered, text-led page: big navy headline, gray subheading, then stacked cards. */
export function Page({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-xl space-y-5 px-4 pt-7">
      <div className="text-center">
        <h1 className="text-4xl leading-tight">{title}</h1>
        <div className="mt-2 text-xl text-muted-foreground">{intro}</div>
      </div>
      {children}
    </main>
  );
}

export function DemoBanner({ children }: { children: ReactNode }) {
  return (
    <p role="note" className="rounded-xl bg-gold px-4 py-3 text-center text-lg text-gold-foreground">
      <strong className="font-extrabold tracking-wide uppercase">Demo data.</strong> {children}
    </p>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl bg-card p-5 shadow-card", className)}>{children}</div>;
}

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "gold" | "outline" | "danger";
};

export function BigButton({ tone = "primary", className, type = "button", ...props }: BigButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-14 w-full items-center justify-center rounded-full border-2 px-6 py-3 text-center text-lg leading-snug font-bold shadow-card transition-colors disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none",
        tone === "primary" &&
          "border-primary bg-primary text-primary-foreground hover:border-navy hover:bg-navy",
        tone === "gold" && "border-gold bg-gold text-gold-foreground hover:bg-gold/85",
        tone === "outline" && "border-primary bg-card text-primary hover:bg-secondary",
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
          <span aria-hidden="true" className="mt-2.5 size-2.5 rounded-full bg-gold ring-1 ring-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
