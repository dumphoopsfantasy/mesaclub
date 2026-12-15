import { Link } from "@tanstack/react-router";
import { ClipboardList, FileText, ListChecks, Users, Workflow } from "lucide-react";
import { useEffect, type ButtonHTMLAttributes, type ReactNode } from "react";

import { setLanguage, useT, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const APP_NAME = "MesaClub";
/** The tagline and every other sentence live in src/lib/i18n (English and Greek). */
export const CLUB_NAME = "Cultural Center Hrisohorafiton Alexander the Great";
/** The club's Alexander the Great emblem, as used on hrisoclub.com. See README "Club icon". */
export const CLUB_ICON_SRC = "/hrisoclub-icon.svg";

const navItems = [
  { to: "/", key: "here", icon: Users, exact: true },
  { to: "/admin", key: "admin", icon: ClipboardList, exact: false },
  { to: "/consent", key: "consent", icon: FileText, exact: false },
  { to: "/setup", key: "setup", icon: ListChecks, exact: false },
  { to: "/architecture", key: "architecture", icon: Workflow, exact: false },
] as const;

/** Short visible labels, with each language's full name kept for screen readers. */
const languages: readonly { lang: Lang; text: string; name: string }[] = [
  { lang: "en", text: "EN", name: "English" },
  { lang: "el", text: "ΕΛ", name: "Ελληνικά" },
];

/** EN | ΕΛ switch shown in the top bar on every screen. The choice is kept on the device. */
function LanguageToggle() {
  const { lang } = useT();
  return (
    <div
      role="group"
      aria-label="Language / Γλώσσα"
      className="ml-auto flex shrink-0 rounded-full border-2 border-navy-foreground"
    >
      {languages.map((option) => (
        <button
          key={option.lang}
          type="button"
          lang={option.lang}
          aria-pressed={lang === option.lang}
          onClick={() => setLanguage(option.lang)}
          className="min-h-11 min-w-12 rounded-full px-3 text-base font-extrabold tracking-wide aria-pressed:bg-gold aria-pressed:text-gold-foreground aria-pressed:underline aria-pressed:underline-offset-4 sm:px-5"
        >
          <span aria-hidden="true">{option.text}</span>
          <span className="sr-only">{option.name}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * Navy top bar, navigation and the single <main>. Navigation sits at the bottom within thumb
 * reach on phones and moves to the side from tablet width up. Solid surfaces only.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { lang, t } = useT();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-gold focus-visible:px-5 focus-visible:py-3 focus-visible:text-lg focus-visible:font-bold focus-visible:text-gold-foreground"
      >
        {t.shell.skip}
      </a>

      <header className="on-navy border-b-4 border-gold bg-navy pt-[env(safe-area-inset-top)] text-navy-foreground">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 py-2 pr-[max(0.5rem,env(safe-area-inset-right))] pl-[max(0.5rem,env(safe-area-inset-left))] min-[400px]:gap-x-3 min-[400px]:pr-[max(1rem,env(safe-area-inset-right))] min-[400px]:pl-[max(1rem,env(safe-area-inset-left))] sm:py-3">
          <img
            src={CLUB_ICON_SRC}
            alt={t.shell.emblemAlt}
            width={48}
            height={48}
            className="size-[clamp(2rem,11vw,3rem)] shrink-0"
          />
          <Link
            to="/"
            lang="en"
            className="flex min-h-12 min-w-0 flex-col justify-center leading-none"
          >
            <span className="text-[clamp(1.35rem,6.2vw,2rem)] font-extrabold tracking-tight">
              {APP_NAME}
            </span>
            <span className="mt-1 hidden text-base font-semibold text-gold min-[430px]:block">
              {t.tagline}
            </span>
          </Link>
          <LanguageToggle />
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        <nav
          aria-label={t.shell.navLabel}
          className="on-navy fixed inset-x-0 bottom-0 z-40 border-t-4 border-gold bg-navy pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-navy-foreground md:static md:w-64 md:shrink-0 md:border-t-0 md:border-r-4 md:pr-0 md:pb-0"
        >
          <div className="md:sticky md:top-0 md:p-3">
            <ul className="grid grid-cols-5 md:grid-cols-1 md:gap-1">
              {navItems.map((item) => (
                <li key={item.to} className="min-w-0">
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.exact }}
                    className="flex min-h-18 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[clamp(0.85rem,4.2vw,1.05rem)] font-bold md:min-h-14 md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-4 md:text-lg"
                    activeProps={{
                      className: "bg-gold text-gold-foreground",
                      "aria-current": "page",
                    }}
                  >
                    <item.icon aria-hidden="true" className="size-7 shrink-0" />
                    <span className="md:hidden">{t.shell.nav[item.key].short}</span>
                    <span className="hidden md:inline">{t.shell.nav[item.key].label}</span>
                  </Link>
                </li>
              ))}
            </ul>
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
  const { t } = useT();

  // Browser-tab title in the selected language (the server-rendered one is English).
  useEffect(() => {
    document.title = t.pageTitle(title);
  }, [t, title]);

  return (
    <div
      className={cn(
        "mx-auto max-w-xl px-4 md:max-w-2xl md:px-6 md:pt-4",
        compact ? "space-y-3 pt-3 min-[360px]:space-y-4 min-[360px]:pt-4" : "space-y-5 pt-6",
      )}
    >
      <div className="text-center">
        <h1
          className={cn(
            "leading-tight font-extrabold text-primary",
            compact ? "text-[1.7rem] sm:text-3xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </h1>
        <div aria-hidden="true" className="mx-auto mt-1.5 h-1 w-16 rounded-full bg-gold" />
        {intro && <div className="mt-2 text-xl text-muted-foreground">{intro}</div>}
      </div>
      {children}
    </div>
  );
}

/** Small always-visible label that this is sample data, never a live reading. */
export function DemoPill() {
  const { t } = useT();
  return (
    <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-[clamp(0.8rem,4.2vw,1rem)] font-extrabold whitespace-nowrap text-gold-foreground uppercase min-[360px]:tracking-wide">
      {t.demo.pill}
    </span>
  );
}

export function DemoBanner({ children }: { children: ReactNode }) {
  const { t } = useT();
  return (
    <p
      role="note"
      className="rounded-2xl bg-gold px-4 py-3 text-center text-lg text-gold-foreground shadow-card"
    >
      <strong className="font-extrabold tracking-wide uppercase">{t.demo.strong}</strong> {children}
    </p>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-3xl border border-border bg-card p-5 shadow-card", className)}>
      {children}
    </div>
  );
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
          "border-primary bg-primary text-primary-foreground hover:border-navy hover:bg-navy hover:text-navy-foreground",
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
    <section className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
      <h2 className="border-l-8 border-gold pl-3 text-2xl leading-snug">{title}</h2>
      <div className="mt-4 space-y-3 text-lg">{children}</div>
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
