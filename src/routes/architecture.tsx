import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Cpu, MonitorSmartphone, Smartphone, Wifi } from "lucide-react";

import { BulletList, DemoBanner, PilotPage, Section } from "@/components/club/ui";

const TITLE = "Architecture — Hrisoclub Presence";
const DESCRIPTION =
  "How the presence pilot works: phone, dedicated club Wi-Fi, local presence computer, private page. Includes limits and pilot boundaries.";

export const Route = createFileRoute("/architecture")({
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
  component: ArchitecturePage,
});

const flow = [
  {
    icon: Smartphone,
    title: "Participant's phone",
    text: "An enrolled phone in a pocket or on the table. Nothing to open, nothing to press.",
  },
  {
    icon: Wifi,
    title: "Dedicated club Wi-Fi",
    text: "The phone joins the pilot-only network by itself when it is inside the club.",
  },
  {
    icon: Cpu,
    title: "Local presence computer",
    text: "A Raspberry Pi or spare computer at the club checks which enrolled phones are connected right now.",
  },
  {
    icon: MonitorSmartphone,
    title: "Private presence page",
    text: "Participants open one page at home and see first names marked “Here now”.",
  },
] as const;

function ArchitecturePage() {
  return (
    <PilotPage
      title="Architecture"
      intro="How the real pilot would work, in four steps. None of it is connected in this prototype."
    >
      <DemoBanner>This is a plan. The page you see today runs on sample data only.</DemoBanner>

      <ol aria-label="How presence reaches the page">
        {flow.map((step, index) => (
          <li key={step.title}>
            {index > 0 && (
              <ArrowDown aria-hidden="true" className="mx-auto my-2 size-9 text-primary" />
            )}
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-primary bg-card p-5">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <step.icon aria-hidden="true" className="size-8" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-2xl leading-snug font-bold">
                  {index + 1}. {step.title}
                </span>
                <span className="mt-1 block text-lg">{step.text}</span>
              </span>
            </div>
          </li>
        ))}
      </ol>

      <section className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <h2 className="text-2xl font-bold text-gold">Wi-Fi detects the phone, not the person</h2>
        <p className="mt-3 text-lg">
          The system only knows that a phone is connected to the club Wi-Fi. It cannot know who is
          holding it, or whether anyone is. Treat “Here now” as a good hint, not a promise.
        </p>
      </section>

      <Section title="When the page can say “here” by mistake">
        <BulletList
          items={[
            "The phone was left behind at the club.",
            "Someone else brought the participant's phone.",
            "The person just left; the name stays for a few minutes until the system notices.",
            "The phone is in the parking lot or next door, still within Wi-Fi reach.",
          ]}
        />
      </Section>

      <Section title="When the page can miss someone who is there">
        <BulletList
          items={[
            "The phone is at home, switched off, out of battery or in airplane mode.",
            "Wi-Fi is turned off on the phone, or it joined the regular club Wi-Fi instead.",
            "The phone is asleep and dropped off Wi-Fi to save battery.",
            "The iPhone's Private Wi-Fi Address is not set to Fixed, so it looks like an unknown device.",
            "A new or reset phone that has not been enrolled again.",
            "The club's internet, router or presence computer is down.",
          ]}
        />
      </Section>

      <Section title="Pilot boundaries">
        <BulletList
          items={[
            "Opt-in only, with written consent. Anyone can withdraw and have phone and page access removed.",
            "Automatic through club Wi-Fi. No check-in button.",
            "Current presence only. No alerts, no history for participants.",
            "No map, no location outside the club, no cameras.",
            "Slack stays council-only and separate.",
            "Free software, no monthly subscription.",
          ]}
        />
      </Section>

      <Section title="What is stored, and where">
        <BulletList
          items={[
            "Participant: a pilot ID, first name and initials. Nothing else, and no link to household or dues records.",
            "Enrollment (volunteer only): consent status, phone enrolled, page access, last seen.",
            "Presence: the list of pilot IDs here right now and the time it was last checked.",
            "Phone hardware addresses stay on the presence computer at the club and are never sent to the page.",
          ]}
        />
      </Section>

      <Section title="Next steps to connect the real thing">
        <BulletList
          items={[
            "Council approves the consent wording and the checklist.",
            "The presence computer offers one small, password-protected feed: who is here now.",
            "This page swaps its sample data for that feed and refreshes every minute or so.",
            "A private sign-in is added so only participants can open the page.",
            "The demo label and demo controls are removed.",
          ]}
        />
      </Section>
    </PilotPage>
  );
}
