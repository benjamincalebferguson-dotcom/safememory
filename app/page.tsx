import Link from "next/link";
import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import {
  ContinuityIcon,
  ContributionIcon,
  ExportIcon,
  LockInIcon,
  OwnershipIcon,
  PrivacyIcon,
  TransparencyIcon,
} from "@/components/trust-icons";
import { homeHeroLinks, measurementCategories, reviewEntries, upcomingReviews, whyItMatters } from "@/lib/site-data";

export default function Home() {
  const categoryIcons = [
    OwnershipIcon,
    ExportIcon,
    PrivacyIcon,
    ContributionIcon,
    ContinuityIcon,
    LockInIcon,
    TransparencyIcon,
  ];

  return (
    <div className="home-stack">
      <section className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Public memorial trust framework</p>
          <h1 className="display-title">A trust standard for memorial technology.</h1>
          <p className="page-lead">
            Safe Memory helps families and builders understand whether a memorial
            platform respects ownership, portability, transparency, and
            long-term family control.
          </p>
          <div className="button-row">
            {homeHeroLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  link.variant === "ghost"
                    ? "button button--ghost"
                    : link.variant === "secondary"
                      ? "button button--outline"
                      : "button button--solid"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hero-constellation">
            {measurementCategories.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <EditorialImage
          src="/images/Gemini_Generated_Image_u1vhr3u1vhr3u1vh.png"
          alt="Printed family photographs beside a laptop displaying a family archive folder structure"
          eyebrow="Archive portability"
          title="Memorial systems should not trap the archive they help organise."
          body="Safe Memory treats continuity and exportability as trust concerns, not hidden edge cases."
          priority
        />
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">Why Safe Memory exists</p>
          <h2 className="section-title">
            Clarity before trust, not after a family is already committed.
          </h2>
          <p className="section-copy">
            Memorial products often sit at the intersection of grief, family
            contribution, privacy, and long-term digital stewardship. Safe
            Memory exists to make those conditions understandable in public.
          </p>
        </div>
        <div className="section-block section-block--aside">
          <div className="surface-panel">
            <p className="stat-chip">Mission</p>
            <p className="section-copy">
              To help families, memorial providers, and builders understand what
              trustworthy memorial technology should look like.
            </p>
          </div>
        </div>
      </section>

      <section className="metric-grid">
        {whyItMatters.map((item, index) => (
          <article key={item.title} className="metric-card">
            {index === 0 ? <OwnershipIcon /> : index === 1 ? <ContinuityIcon /> : index === 2 ? <ExportIcon /> : <LockInIcon />}
            <span className="metric-card__index">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p className="card-copy">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">What Safe Memory measures</p>
          <h2 className="section-title">
            A review lens for memorial products, not a mood board for trust.
          </h2>
        </div>
        <div className="section-block section-block--aside">
          <p className="muted-note">
            The framework is designed to support public reviews, comparative
            scoring, and future certification without changing its core purpose.
          </p>
        </div>
      </section>

      <section className="detail-grid">
        {measurementCategories.map((item, index) => {
          const Icon = categoryIcons[index];

          return (
          <article key={item} className="detail-card">
            <Icon />
            <p className="eyebrow">{item}</p>
            <h3>{item}</h3>
            <p className="card-copy">
              Published criteria make it easier to compare memorial platforms in
              a way that stays useful to families, providers, and builders.
            </p>
          </article>
          );
        })}
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">How the framework works</p>
          <h2 className="section-title">
            Principles first. Criteria second. Reviews and certification after that.
          </h2>
        </div>
      </section>

      <section className="detail-grid">
        {[
          "Define the principles behind trustworthy memorial technology.",
          "Publish transparent scoring criteria against those principles.",
          "Evaluate memorial products against the published framework.",
          "Use the same framework to support future certification over time.",
        ].map((item, index) => (
          <article key={item} className="detail-card">
            <span className="metric-card__index">Step {index + 1}</span>
            <h3>{item}</h3>
          </article>
        ))}
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">Relationship to Memorial Agent</p>
          <h2 className="section-title">
            Safe Memory is broader than any single memorial product.
          </h2>
          <p className="section-copy">
            Memorial Agent is one product designed to align with Safe Memory
            principles. The framework itself is intended to function as a public
            trust standard that can evaluate memorial technology more broadly.
          </p>
        </div>
        <div className="section-block section-block--aside">
          <div className="surface-panel">
            <p className="stat-chip">Transparent note</p>
            <p className="section-copy">
              Safe Memory is not presented as a fake regulator. It is a public,
              evolving framework with a declared connection to Memorial Agent.
            </p>
          </div>
        </div>
      </section>

      <section className="review-grid">
        {reviewEntries.map((review) => (
          <article key={review.slug} className="review-card">
            <span className="stat-chip">{review.ratingBand}</span>
            <h3>{review.name}</h3>
            <p className="card-copy">{review.summary}</p>
            <div className="review-meta">
              <span>Score {review.score}</span>
              <span>{review.status}</span>
              <span>{review.focus}</span>
            </div>
            <div className="button-row">
              <Link href={`/reviews/${review.slug}`} className="button button--outline">
                Read Review
              </Link>
            </div>
          </article>
        ))}
        {upcomingReviews.map((item) => (
          <article key={item.name} className="review-card">
            <span className="stat-chip">In development</span>
            <h3>{item.name}</h3>
            <p className="card-copy">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <EditorialImage
            src="/images/Gemini_Generated_Image_eersdneersdneers.png"
            alt="Family members gathered around a table looking through a photo album together"
            eyebrow="Public-interest lens"
            title="Memorial technology should be judged by what families can actually retain and understand."
            body="The site is designed to feel calm and exacting: closer to a standards framework than to a product funnel."
          />
        </div>
        <div className="section-block section-block--aside">
          <div className="surface-panel">
            <p className="stat-chip">Visual note</p>
            <p className="section-copy">
              Images are used sparingly here. They support the trust story, but
              the framework itself stays primary.
            </p>
          </div>
        </div>
      </section>

      <CtaStrip
        eyebrow="Next steps"
        title="Read the standard, inspect the framework, or start with the family guide."
        body="The first version of Safe Memory is built to explain the standard clearly and make room for future reviews, certification pathways, and public updates."
        primary={{ href: "/standard", label: "Read the Standard" }}
        secondary={{ href: "/families", label: "For Families" }}
      />
    </div>
  );
}
