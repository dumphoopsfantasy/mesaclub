import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DemoBanner, Page } from "@/components/club/ui";

const TITLE = "Setup Checklist — MesaClub";
const DESCRIPTION =
  "Step-by-step setup checklist for the MesaClub Wi-Fi presence pilot: network, presence collector, security checks, phone enrollment, tests and council approval.";

export const Route = createFileRoute("/setup")({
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
  component: SetupPage,
});

const steps = [
  {
    id: "router",
    title: "Inspect the router and access point",
    detail:
      "Write down the make and model and who holds the admin password. Check three things: can it offer a guest or opt-in network, can it give the 5 GHz and 2.4 GHz bands separate names, and does it show a list of connected devices (client list, DHCP list or an API).",
  },
  {
    id: "ssid",
    title: "Choose the designated opt-in Wi-Fi network",
    detail:
      "Either a dedicated guest/opt-in network, or a separate 5 GHz or 2.4 GHz network name on the existing Wi-Fi, used only by pilot phones. Phones on the regular club Wi-Fi are never looked at. A basement-only network name or access point can define the designated area.",
  },
  {
    id: "band",
    title: "Pick the band by walking the building",
    detail:
      "5 GHz stays closer to the access point but may be weak in the basement. 2.4 GHz reaches farther and may pick up people upstairs or outside. Test both where members actually sit before deciding.",
  },
  {
    id: "isolation",
    title: "Isolate the pilot network, then check phones can still be counted",
    detail:
      "Pilot phones should not reach office computers, the cameras or each other. Caveat: guest-network client isolation can also hide phones from a scan. If so, the collector reads the router or access point's client list, DHCP list or API instead.",
  },
  {
    id: "computer",
    title: "Choose the presence collector",
    detail:
      "Kosta Tekelis notes the club already has an always-on HP mini PC behind the TV that relays camera footage. It may be used instead of a Raspberry Pi. A separate small computer (Raspberry Pi or spare PC) is the cleaner security boundary.",
  },
  {
    id: "hp-isolation",
    title: "If the HP mini PC is used, verify it is walled off from the cameras",
    detail:
      "The collector runs under its own limited account with no camera passwords and no camera or admin access, with least privilege. It makes outbound connections only and opens no inbound ports. If any of this cannot be verified, use a separate small computer.",
  },
  {
    id: "software",
    title: "Install NetAlertX or similar free presence software",
    detail:
      "Free, open-source software that lists the devices on a network. No monthly subscription and no cloud account. Turn off alert and notification features. It must not read camera footage or do any AI camera scanning.",
  },
  {
    id: "enroll",
    title: "Enroll each participant's phone",
    detail:
      "Only after the paper consent is signed. With the participant present, join their phone to the pilot Wi-Fi and label that one device with their first name.",
  },
  {
    id: "iphone",
    title: "iPhone: set Private Wi-Fi Address to Fixed",
    detail:
      "On the iPhone open Settings, Wi-Fi, tap the (i) beside the pilot network, then Private Wi-Fi Address, and choose Fixed. Otherwise the phone can look like a new device and drop off the page. On Android, check the network's privacy setting keeps the same address for this network.",
  },
  {
    id: "tests",
    title: "Run the pilot tests",
    detail:
      "Arrive, leave, phone asleep in a pocket for an hour, phone left behind, phone switched off, two people at once, nobody here. Also stand upstairs and outside to see whether the page wrongly says here. Note how many minutes each change takes to show.",
  },
  {
    id: "mockup",
    title: "Compare mockups",
    detail:
      "Alvis may draw up a mockup too. Put it beside this prototype and let the council and a few regulars choose what reads best.",
  },
  {
    id: "council",
    title: "Get council approval",
    detail:
      "The council reviews the consent wording, the security checks, the test notes and who runs the pilot, and votes before any real participant is enrolled.",
  },
] as const;

function SetupPage() {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());

  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Page
      title="Setup Checklist"
      intro="What has to be in place before the real pilot starts. Everything uses equipment the club owns and free software."
    >
      <DemoBanner>
        Planning list only. Ticks are not saved and nothing here touches the club network.
      </DemoBanner>

      <p className="text-center text-2xl font-extrabold text-primary" aria-live="polite">
        {done.size} of {steps.length} done
      </p>

      <ol className="space-y-3">
        {steps.map((step, index) => {
          const checked = done.has(step.id);
          return (
            <li key={step.id}>
              <label
                className={`grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border-2 bg-card p-5 shadow-card ${
                  checked ? "border-primary" : "border-transparent"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(step.id)}
                  className="mt-1 size-8 shrink-0 accent-primary"
                />
                <span className="min-w-0">
                  <span className="block text-2xl leading-snug font-extrabold text-primary">
                    {index + 1}. {step.title}
                  </span>
                  <span className="mt-2 block text-lg">{step.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </Page>
  );
}
