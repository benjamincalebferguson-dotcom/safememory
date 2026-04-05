import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "For Builders",
  description:
    "Guidance for developers and memorial businesses building products that deserve trust through portability, transparency, and family control.",
};

const builderPoints = [
  {
    title: "Trust in memorial products is architectural",
    body: "Families infer trust from what the product actually makes possible, not only from reassuring claims in copy.",
  },
  {
    title: "Lock-in is a weak long-term strategy",
    body: "If continuity depends on fear of leaving, the product has a trust problem even if the interface looks polished.",
  },
  {
    title: "Portability can strengthen confidence",
    body: "Clear archive recovery pathways can increase trust because families understand they are choosing a service, not surrendering an archive.",
  },
  {
    title: "Review-first contribution flows matter",
    body: "Memorial systems should distinguish invited contribution from automatic archive inclusion.",
  },
  {
    title: "Permissions should be understandable",
    body: "Privacy settings only build trust when non-technical users can interpret them correctly.",
  },
  {
    title: "Long-term access deserves explicit planning",
    body: "Continuity, inheritance, and post-subscription behavior should be product concerns, not support edge cases.",
  },
];

export default function BuildersPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="For Builders"
        title="Building memorial products that deserve trust."
        description="Safe Memory is also intended as a product and design framework for developers, memorial businesses, and builders who want to make ownership, portability, permissions, and long-term family control visible by design."
      />

      <section className="builder-grid">
        {builderPoints.map((point) => (
          <article key={point.title} className="builder-point">
            <p className="eyebrow">Builder guidance</p>
            <h3>{point.title}</h3>
            <p className="card-copy">{point.body}</p>
          </article>
        ))}
      </section>

      <EditorialImage
        src="/images/Gemini_Generated_Image_1f8ssp1f8ssp1f8s.png"
        alt="A person working on a laptop beside a notebook in a quiet room overlooking trees"
        eyebrow="Builder lens"
        title="Trust needs to be built into the product model, not added as reassurance later."
        body="Safe Memory is aimed at teams who want clear architectural commitments around contribution, access, and portability."
      />

      <CtaStrip
        eyebrow="Builder interest"
        title="Designing toward Safe Memory alignment starts with clear public commitments."
        body="The framework is intended to become useful to product teams before any certification layer is formalised."
        primary={{ href: "/contact", label: "Contact Safe Memory" }}
        secondary={{ href: "/standard", label: "Read the Standard" }}
      />
    </div>
  );
}
