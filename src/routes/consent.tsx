import { createFileRoute } from "@tanstack/react-router";

import { BulletList, DemoBanner, PilotPage, Section } from "@/components/club/ui";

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
  return (
    <PilotPage
      title="Consent"
      intro="Draft wording for the paper form each participant reads and signs. Taking part is a choice. Nobody is added without signing."
    >
      <DemoBanner>
        Draft text for the council to review. No one has signed anything, and this page collects
        nothing.
      </DemoBanner>

      <Section title="What this is">
        <p>
          A small group of club friends can open one private page at home and see which of them is
          at the club right now. That way you do not have to drive by to find out.
        </p>
      </Section>

      <Section title="What I agree to">
        <BulletList
          items={[
            "My phone will join a special club Wi-Fi network set up for this pilot.",
            "When my phone is on that Wi-Fi, my first name will show as “Here now” on the private page.",
            "When my phone leaves the Wi-Fi, my name comes off the page a few minutes later.",
            "Only the other people in the pilot, and the council volunteer who runs it, can open the page.",
          ]}
        />
      </Section>

      <Section title="What will never happen">
        <BulletList
          items={[
            "No one is told when I arrive or when I leave. There are no alerts.",
            "No one can see where I am when I am not at the club. There is no map.",
            "Participants cannot see a history of my visits.",
            "No cameras or camera footage are used, and nothing scans video to recognise people.",
            "My club key fob is not checked against this page.",
            "My name here is not connected to my household, dues or membership records.",
            "Nothing is posted to Slack. Slack stays with the council only.",
            "Nothing is sold, shared outside the club, or sent to another company.",
          ]}
        />
      </Section>

      <Section title="What I should know">
        <BulletList
          items={[
            "The Wi-Fi notices my phone, not me. If I leave my phone at the club, the page may say I am there. If my phone is off or at home, the page will not show me.",
            "I do not have to press anything. There is no check-in button.",
            "The pilot volunteer can see when my phone was last noticed, only to fix problems.",
          ]}
        />
      </Section>

      <Section title="If I change my mind">
        <p>
          I can stop at any time, for any reason, by telling the pilot volunteer or any council
          member, in person or by phone. I do not need to explain.
        </p>
        <BulletList
          items={[
            "My phone is taken off the pilot Wi-Fi list.",
            "My access to the private page is turned off.",
            "My name stops appearing for everyone else.",
            "The pilot record about my phone is deleted.",
            "Stopping does not affect my membership or my welcome at the club in any way.",
          ]}
        />
      </Section>

      <section className="rounded-2xl border-2 border-primary bg-card p-5">
        <h2 className="text-2xl font-bold text-primary">Signature (on paper)</h2>
        <p className="mt-3 text-lg">
          I have read this, or it was read to me, and I choose to take part.
        </p>
        <dl className="mt-4 space-y-6 text-lg">
          {["Name", "Signature", "Date", "Explained by (council member)"].map((label) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd aria-hidden="true" className="mt-6 border-b-2 border-foreground" />
            </div>
          ))}
        </dl>
        <p className="mt-4 text-base text-muted-foreground">
          The signed paper is kept by the council, separate from this page.
        </p>
      </section>
    </PilotPage>
  );
}
