import Link from "next/link";
import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";
import { LockInIcon, OwnershipIcon, TransparencyIcon } from "@/components/trust-icons";
import { formatDisplayDate, reviewEntries } from "@/lib/site-data";

export const metadata = {
  title: "Reviews",
  description:
    "Safe Memory reviews comparing memorial platforms against a published framework for ownership, portability, transparency, and family control.",
};

export default function ReviewsPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Safe Memory Reviews"
        title="Public reviews of memorial platforms against the published framework."
        description="These reviews compare memorial services using the same published criteria, with dated assessments, category scores, and plain-language summaries."
      />

      <section className="surface-panel">
        <p className="eyebrow">Lens</p>
        <div className="hero-constellation">
          <span><OwnershipIcon className="icon-frame--small" />Best for portability</span>
          <span><TransparencyIcon className="icon-frame--small" />Strongest transparency</span>
          <span><LockInIcon className="icon-frame--small" />Highest lock-in risk</span>
          <span><OwnershipIcon className="icon-frame--small" />Best family control</span>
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
              <span>Reviewed {formatDisplayDate(review.reviewedOn)}</span>
            </div>
            <div className="button-row">
              <Link href={`/reviews/${review.slug}`} className="button button--solid">
                View Full Review
              </Link>
            </div>
          </article>
        ))}
      </section>

      <p className="muted-note">
        Reviews are intended to stay factual and specific. The aim is to make
        memorial platform practices easier to understand, not to sound
        vindictive or theatrical.
      </p>

      <EditorialImage
        src="/images/dbc31ff8-5ab6-4e28-9ac5-1acaeb891526.jpg"
        alt="A secure access interface shown above physical family photographs on a table"
        eyebrow="Review basis"
        title="Reviews should answer real archive questions, not just assign a number."
        body="The strongest review pages explain what happens to access, exports, privacy, and contributions in plain language."
      />

      <CtaStrip
        eyebrow="Family guide"
        title="Families can also start with the questions that matter most."
        body="If you are choosing a memorial platform under pressure, the family guide is a shorter route into the same trust questions."
        primary={{ href: "/families", label: "Read the Family Guide" }}
      />
    </div>
  );
}
