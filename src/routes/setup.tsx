import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DemoBanner, Page } from "@/components/club/ui";
import { useT } from "@/lib/i18n";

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

function SetupPage() {
  const { t } = useT();
  const steps = t.setup.steps;
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());

  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Page
      title={t.setup.title}
      intro={t.setup.intro}
    >
      <DemoBanner>{t.setup.banner}</DemoBanner>

      <p className="text-center text-2xl font-extrabold text-primary" aria-live="polite">
        {t.setup.progress(done.size, steps.length)}
      </p>

      <ol className="space-y-3">
        {steps.map((step, index) => {
          const checked = done.has(step.id);
          return (
            <li key={step.id}>
              <label
                className={`grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl border-2 bg-card p-5 shadow-card ${
                  checked ? "border-primary bg-secondary" : "border-border"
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
