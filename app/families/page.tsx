import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "For Families",
  description:
    "A family-facing guide to the questions that matter before trusting a memorial platform with photos, stories, and recordings.",
};

const familyQuestions = [
  "Who owns what we upload?",
  "Can we download everything later?",
  "What happens if we stop paying?",
  "Will photos, videos, and stories remain accessible?",
  "Is contribution from other family members clearly managed?",
  "Are we relying entirely on one company to preserve everything?",
];

export default function FamiliesPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="For Families"
        title="What families should ask before trusting a memorial platform."
        description="Families often make memorial technology decisions at stressful, emotional times. Safe Memory exists to make the trust questions easier to see before anything important is uploaded."
      />

      <section className="family-grid">
        {familyQuestions.map((question) => (
          <article key={question} className="family-question">
            <p className="eyebrow">Checklist question</p>
            <h3>{question}</h3>
            <p className="card-copy">
              A trustworthy provider should be able to answer this clearly, in
              plain language, without making you assemble the answer from
              fragments.
            </p>
          </article>
        ))}
      </section>

      <EditorialImage
        src="/images/Gemini_Generated_Image_odh82sodh82sodh8.png"
        alt="Multiple generations of a family sitting together and looking through an album of old photographs"
        eyebrow="Family context"
        title="These decisions are rarely made under calm technical conditions."
        body="That is exactly why ownership, export rights, and continuity should be visible before a memorial platform is trusted."
      />

      <section className="policy-panel">
        <p className="eyebrow">Why this matters</p>
        <h2>Families should not need to become technical experts in the middle of grief.</h2>
        <p className="section-copy">
          Safe Memory is intended to make the practical questions legible:
          ownership, export rights, access continuity, contribution handling,
          and long-term dependence on one provider.
        </p>
      </section>

      <CtaStrip
        eyebrow="Next step"
        title="Use the review index to compare memorial platforms against the same trust lens."
        body="The family guide is a starting point. Reviews and the scoring framework go deeper when you need a more structured comparison."
        primary={{ href: "/reviews", label: "Explore Reviewed Platforms" }}
      />
    </div>
  );
}
