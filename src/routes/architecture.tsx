import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Cpu, MonitorSmartphone, Smartphone, Wifi } from "lucide-react";

import { BulletList, DemoBanner, Page, Section } from "@/components/club/ui";
import { useT } from "@/lib/i18n";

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

const flowIcons = [Smartphone, Wifi, Cpu, MonitorSmartphone] as const;

function ArchitecturePage() {
  const { t } = useT();
  const a = t.architecture;
  return (
    <Page title={a.title} intro={a.intro}>
      <DemoBanner>{a.banner}</DemoBanner>

      <ol aria-label={a.flowLabel}>
        {a.flow.map((step, index) => {
          const Icon = flowIcons[index] ?? Smartphone;
          return (
            <li key={step.title}>
              {index > 0 && (
                <ArrowDown aria-hidden="true" className="mx-auto my-2 size-9 text-primary" />
              )}
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-gold">
                  <Icon aria-hidden="true" className="size-8" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-2xl leading-snug">
                    {index + 1}. {step.title}
                  </h2>
                  <p className="mt-1 text-lg">{step.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="on-navy rounded-3xl bg-navy p-5 text-navy-foreground shadow-card sm:p-6">
        <h2 className="text-2xl text-gold">{a.phoneTitle}</h2>
        <p className="mt-3 text-lg">{a.phoneText}</p>
      </section>

      {a.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          <BulletList items={section.items} />
        </Section>
      ))}
    </Page>
  );
}
