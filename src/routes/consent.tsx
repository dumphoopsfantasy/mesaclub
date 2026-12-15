import { createFileRoute } from "@tanstack/react-router";

import { ConsentNotice } from "@/components/club/consent-notice";
import { BulletList, DemoBanner, Page, Section } from "@/components/club/ui";
import { useT } from "@/lib/i18n";

const TITLE = "Consent — MesaClub";
const DESCRIPTION =
  "Plain-language consent and withdrawal explanation for the opt-in club Wi-Fi presence pilot.";

export const Route = createFileRoute("/consent")({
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
  component: ConsentPage,
});

function ConsentPage() {
  const { t } = useT();
  const c = t.consent;
  return (
    <Page title={c.title} intro={c.intro}>
      <DemoBanner>{c.banner}</DemoBanner>

      <Section title={c.whatTitle}>
        <p>{c.whatText}</p>
      </Section>

      <Section title={c.agreeTitle}>
        <BulletList items={c.agree} />
      </Section>

      <Section title={c.neverTitle}>
        <BulletList items={c.never} />
      </Section>

      <Section title={c.knowTitle}>
        <BulletList items={c.know} />
      </Section>

      <Section title={c.changeTitle}>
        <p>{c.changeText}</p>
        <BulletList items={c.change} />
      </Section>

      <ConsentNotice />

      <section className="rounded-3xl border border-t-8 border-border border-t-gold bg-card p-5 shadow-card sm:p-6">
        <h2 className="text-2xl">{c.signTitle}</h2>
        <p className="mt-3 text-lg">{c.signText}</p>
        <dl className="mt-4 space-y-6 text-lg">
          {c.signFields.map((label) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd aria-hidden="true" className="mt-6 border-b-2 border-foreground" />
            </div>
          ))}
        </dl>
        <p className="mt-4 text-base text-muted-foreground">{c.signNote}</p>
      </section>
    </Page>
  );
}
