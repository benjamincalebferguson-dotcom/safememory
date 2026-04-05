import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";
import {
  ContributionIcon,
  ContinuityIcon,
  ExportIcon,
  OwnershipIcon,
  PrivacyIcon,
  TransparencyIcon,
} from "@/components/trust-icons";
import { standardCategories } from "@/lib/site-data";

export const metadata = {
  title: "The Standard",
  description:
    "The Safe Memory Standard for evaluating memorial technology around ownership, portability, transparency, and family control.",
};

export default function StandardPage() {
  const icons = [
    OwnershipIcon,
    ExportIcon,
    TransparencyIcon,
    ContributionIcon,
    ContinuityIcon,
    PrivacyIcon,
    TransparencyIcon,
  ];

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="The Safe Memory Standard"
        title="A living standard for trustworthy memorial technology."
        description="The Safe Memory Standard exists to guide the design and evaluation of memorial products. It focuses on family agency, long-term access, and measurable trust commitments rather than slogans."
      />

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">Standard summary</p>
          <h2 className="section-title">
            Built around measurable commitments, not reassuring language alone.
          </h2>
        </div>
        <div className="section-block section-block--aside">
          <div className="surface-panel">
            <p className="section-copy">
              Safe Memory is designed to help both users and builders understand
              what good memorial technology looks like in practice.
            </p>
          </div>
        </div>
      </section>

      <section className="detail-grid">
        {standardCategories.map((category, index) => {
          const Icon = icons[index];

          return (
          <article key={category.slug} className="detail-card">
            <Icon />
            <p className="eyebrow">{category.title}</p>
            <h3>{category.title}</h3>
            <p className="card-copy">{category.meaning}</p>
            <div className="divider" />
            <p className="card-copy">{category.whyItMatters}</p>
            <div className="divider" />
            <p className="stat-chip">What good looks like</p>
            <ul className="detail-list">
              {category.good.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="stat-chip">What weak practice looks like</p>
            <ul className="detail-list">
              {category.bad.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          );
        })}
      </section>

      <EditorialImage
        src="/images/Gemini_Generated_Image_8c3r5n8c3r5n8c3r.png"
        alt="An older man and child on a bench looking out to sea at sunset"
        eyebrow="Long-term stewardship"
        title="The standard is ultimately about whether a family remains in control over time."
        body="Ownership, portability, permissions, and continuity need to be clear enough that trust is not based on guesswork."
      />

      <CtaStrip
        eyebrow="Living framework"
        title="The standard is intended to evolve as memorial technology evolves."
        body="Safe Memory is structured to remain transparent about its categories, methodology, and revisions rather than pretending to be fixed by authority."
        primary={{ href: "/framework", label: "View the Framework" }}
        secondary={{ href: "/about", label: "Why Safe Memory Exists" }}
      />
    </div>
  );
}
