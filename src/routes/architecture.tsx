import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Cpu, MonitorSmartphone, Smartphone, Wifi } from "lucide-react";

import { BulletList, DemoBanner, Page, Section } from "@/components/club/ui";

const TITLE = "Architecture — MesaClub";
const DESCRIPTION =
  "How the presence pilot works: phone, dedicated club Wi-Fi, local presence collector, private page. Includes security boundaries, network caveats and limits.";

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
    title: "Designated club Wi-Fi",
    text: "The phone joins the pilot-only network by itself when it is inside the club. This may be a guest/opt-in network or a separate 5 GHz or 2.4 GHz network name.",
  },
  {
    icon: Cpu,
    title: "Local presence collector",
    text: "The club's always-on HP mini PC, or a separate Raspberry Pi or small computer, checks which enrolled phones are connected right now. It sends that outward only.",
  },
  {
    icon: MonitorSmartphone,
    title: "Private presence page",
    text: "Participants open one page at home and see first names marked “Here now”.",
  },
] as const;

function ArchitecturePage() {
  return (
    <Page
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
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl bg-card p-5 shadow-card">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-gold">
                <step.icon aria-hidden="true" className="size-8" />
              </span>
              <div className="min-w-0">
                <h2 className="text-2xl leading-snug">
                  {index + 1}. {step.title}
                </h2>
                <p className="mt-1 text-lg">{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="rounded-2xl bg-navy p-5 text-navy-foreground shadow-card">
        <h2 className="text-2xl text-gold">Wi-Fi detects the phone, not the person</h2>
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
            "The phone is upstairs, in the parking lot or next door, still within Wi-Fi reach. This is more likely on 2.4 GHz.",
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
            "The club's internet, router or presence collector is down.",
            "Weak 5 GHz signal in the basement drops the phone off the pilot network.",
          ]}
        />
      </Section>

      <Section title="Security boundaries">
        <BulletList
          items={[
            "MesaClub must not use camera footage or AI camera scanning. Presence comes from Wi-Fi only.",
            "Key-fob cross-reference is not part of Phase 1.",
            "If the HP mini PC is used, the presence collector is kept apart from camera passwords and camera or admin access.",
            "The collector runs with least privilege: its own limited account, only what it needs.",
            "The collector makes outbound connections only and exposes no inbound ports. Nothing from outside connects into the club.",
            "If that isolation cannot be verified, a separate small computer remains the cleaner security boundary.",
          ]}
        />
      </Section>

      <Section title="Network caveats">
        <BulletList
          items={[
            "Guest-network client isolation may block device discovery. The collector may then need the router or access point's API, or its DHCP or client list.",
            "A basement-only network name or access point can define the designated area.",
            "5 GHz is more localized but may have weaker basement coverage.",
            "2.4 GHz reaches farther and may detect people upstairs or outside.",
          ]}
        />
      </Section>

      <Section title="Club input so far">
        <BulletList
          items={[
            "Kosta Tekelis: the club already has an always-on HP mini PC behind the TV relaying camera footage. It may replace a Raspberry Pi as the local presence collector.",
            "Kosta Tekelis: a designated guest/opt-in network, or a separate 5 GHz vs 2.4 GHz network name on the existing Wi-Fi, may be possible.",
            "Alvis may draw up a mockup too.",
          ]}
        />
      </Section>

      <Section title="Pilot boundaries">
        <BulletList
          items={[
            "Opt-in only, with written consent. Anyone can withdraw and have phone and page access removed.",
            "Automatic through club Wi-Fi. No check-in button.",
            "Current presence only. No alerts, no history for participants.",
            "No map, no location outside the club, no cameras or AI scanning.",
            "Slack stays council-only and separate.",
            "Phase 1 is opt-in Wi-Fi presence only: no AI camera scanning, no AI chat or agent actions, no general member tracking.",
            "The list is produced automatically by the club Wi-Fi. It is never presented as written by a person.",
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
            "Phone hardware addresses stay on the presence collector at the club and are never sent to the page.",
          ]}
        />
      </Section>

      <Section title="Next steps to connect the real thing">
        <BulletList
          items={[
            "Council approves the consent wording and the checklist.",
            "The presence collector sends one small, password-protected update outward: who is here now. Nothing connects into the club.",
            "This page swaps its sample data for those updates and refreshes every minute or so.",
            "A private sign-in is added so only participants can open the page.",
            "The demo label and demo controls are removed.",
          ]}
        />
      </Section>
    </Page>
  );
}
