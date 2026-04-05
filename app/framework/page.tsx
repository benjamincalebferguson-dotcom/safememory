import { Fragment } from "react";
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
import { scoreCategories } from "@/lib/site-data";

export const metadata = {
  title: "Scoring Framework",
  description:
    "How Safe Memory scores memorial platforms across ownership, portability, transparency, permissions, and continuity.",
};

export default function FrameworkPage() {
  const icons = [
    OwnershipIcon,
    ExportIcon,
    TransparencyIcon,
    ContributionIcon,
    PrivacyIcon,
    ContinuityIcon,
    ExportIcon,
  ];

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Scoring Framework"
        title="How Safe Memory scores memorial platforms."
        description="The framework uses public criteria to compare memorial services in a consistent, transparent, and non-sensational way. The point is to improve clarity, not manufacture outrage."
      />

      <section className="info-table">
        <p className="eyebrow">Weighted criteria</p>
        <div className="table-grid">
          <div className="table-head">Category</div>
          <div className="table-head">Weight</div>
          <div className="table-head">High-scoring behaviour</div>
          <div className="table-head">Poor-scoring behaviour</div>
          {scoreCategories.map((category, index) => {
            const Icon = icons[index];

            return (
            <Fragment key={category.slug}>
              <div key={`${category.slug}-title`}>
                <div className="table-title">
                  <Icon className="icon-frame--small" />
                  <strong>{category.title}</strong>
                </div>
                <p className="table-note">{category.summary}</p>
              </div>
              <div key={`${category.slug}-weight`}>
                <strong>{category.weight}</strong>
              </div>
              <div key={`${category.slug}-strong`}>{category.strongSignal}</div>
              <div key={`${category.slug}-weak`}>{category.weakSignal}</div>
            </Fragment>
            );
          })}
        </div>
      </section>

      <EditorialImage
        src="/images/a459c9c7-8c96-483f-a00e-7e6e17def268.jpg"
        alt="Family photographs with a transparent privacy slider interface displayed above them"
        eyebrow="Transparent scoring"
        title="The framework is meant to make trust questions legible, not abstract."
        body="Scoring categories are public so families and builders can understand the reasoning behind every review."
      />

      <section className="ratings-grid">
        {[
          ["90–100", "Exceptional", "Strong family control and low lock-in dependence."],
          ["80–89", "Strong", "Trustworthy practices with only limited gaps."],
          ["70–79", "Adequate", "Functional but with meaningful trust questions still open."],
          ["60–69", "Weak", "Noticeable lock-in or transparency concerns."],
          ["Below 60", "High concern", "High lock-in or unresolved trust issues."],
        ].map(([range, label, note]) => (
          <article key={range} className="rating-band">
            <p className="eyebrow">{range}</p>
            <h3>{label}</h3>
            <p className="card-copy">{note}</p>
          </article>
        ))}
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">Method note</p>
          <h2 className="section-title">
            The scoring model is meant to improve transparency, not intensify drama.
          </h2>
          <p className="section-copy">
            Reviews should explain what a platform does well, where its trust
            gaps remain, and how the score was reached. Safe Memory is intended
            to reward clarity and principled memorial architecture, not
            performative criticism.
          </p>
        </div>
      </section>

      <CtaStrip
        eyebrow="Framework in use"
        title="See how the scoring model appears in a real review."
        body="The review index is designed to scale over time while keeping the same core categories and scoring language visible."
        primary={{ href: "/reviews", label: "Browse Reviews" }}
      />
    </div>
  );
}
