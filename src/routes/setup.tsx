import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DemoBanner, PilotPage } from "@/components/club/ui";

const TITLE = "Setup Checklist — Hrisoclub Presence";
const DESCRIPTION =
  "Step-by-step setup checklist for the club Wi-Fi presence pilot: network, presence computer, phone enrollment, tests and council approval.";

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
      "Write down the make and model. Confirm it can run a second Wi-Fi network (often called a guest network or extra SSID) and that someone holds the admin password.",
  },
  {
    id: "ssid",
    title: "Create a dedicated opt-in Wi-Fi network",
    detail:
      "A separate network name used only by pilot phones, with its own password. Members' phones on the regular club Wi-Fi are never looked at.",
  },
  {
    id: "isolation",
    title: "Isolate the pilot network",
    detail:
      "Pilot phones should not be able to reach office computers, the register or each other. Only the presence computer needs to see which phones are connected.",
  },
  {
    id: "computer",
    title: "Set up a Raspberry Pi or spare computer",
    detail:
      "A small always-on computer kept at the club, plugged into the router by cable. It stays in a locked or staff-only spot.",
  },
  {
    id: "software",
    title: "Install NetAlertX or similar free presence software",
    detail:
      "Free, open-source software that lists the devices on a network. No monthly subscription and no cloud account. Turn off any alert or notification features.",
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
      "Arrive, leave, phone asleep in a pocket for an hour, phone left behind, phone switched off, two people at once, nobody here. Note how many minutes each change takes to show.",
  },
  {
    id: "council",
    title: "Get council approval",
    detail:
      "The council reviews the consent wording, the test notes and who runs the pilot, and votes before any real participant is enrolled.",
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
    <PilotPage
      title="Setup Checklist"
      intro="What has to be in place before the real pilot starts. Everything uses equipment the club owns and free software."
    >
      <DemoBanner>
        Planning list only. Ticks are not saved and nothing here touches the club network.
      </DemoBanner>

      <p className="text-2xl font-bold" aria-live="polite">
        {done.size} of {steps.length} done
      </p>

      <ol className="space-y-3">
        {steps.map((step, index) => {
          const checked = done.has(step.id);
          return (
            <li key={step.id}>
              <label
                className={`grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border-2 bg-card p-5 ${
                  checked ? "border-primary" : "border-border"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(step.id)}
                  className="mt-1 size-8 shrink-0 accent-primary"
                />
                <span className="min-w-0">
                  <span className="block font-display text-2xl leading-snug font-bold">
                    {index + 1}. {step.title}
                  </span>
                  <span className="mt-2 block text-lg">{step.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </PilotPage>
  );
}
