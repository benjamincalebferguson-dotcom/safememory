import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";
import { ScoreBar } from "@/components/score-bar";
import { formatDisplayDate, getReviewBySlug, reviewEntries } from "@/lib/site-data";

type ReviewPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return reviewEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: ReviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const review = getReviewBySlug(slug);

  if (!review) {
    return { title: "Review not found" };
  }

  return {
    title: `${review.name} Review`,
    description: review.summary,
  };
}

export default async function ReviewDetailPage({ params }: ReviewPageProps) {
  const { slug } = await params;
  const review = getReviewBySlug(slug);

  if (!review) {
    notFound();
  }

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Platform review"
        title={`${review.name}`}
        accent={`${review.score} / 100`}
        description={review.summary}
      />

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <div className="review-meta">
            <span>{review.ratingBand}</span>
            <span>Reviewed {formatDisplayDate(review.reviewedOn)}</span>
            <span>{review.status}</span>
          </div>
        </div>
        <div className="section-block section-block--aside">
          <div className="score-panel">
            <p className="eyebrow">Overall score</p>
            <div className="review-score">{review.score}</div>
            <p className="card-copy">{review.ratingBand}</p>
          </div>
        </div>
      </section>

      <section className="detail-grid">
        <article className="detail-card">
          <p className="eyebrow">Strengths</p>
          <ul className="detail-list">
            {review.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="detail-card">
          <p className="eyebrow">Concerns</p>
          <ul className="detail-list">
            {review.concerns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <EditorialImage
        src={review.image.src}
        alt={review.image.alt}
        eyebrow="Observed trust surface"
        title="The review framework stays anchored to what a family can actually understand and retain."
        body="Safe Memory reviews use published criteria so the reasoning behind the score remains visible."
      />

      <section className="score-panel">
        <p className="eyebrow">Category breakdown</p>
        <div className="detail-list">
          {review.scores.map((score) => (
            <ScoreBar
              key={score.category}
              label={score.category}
              value={score.value}
              total={score.category.includes("Ownership") || score.category.includes("Exportability") ? 20 : score.category.includes("Contribution") || score.category.includes("Post-subscription") || score.category.includes("Ease") ? 10 : 15}
            />
          ))}
        </div>
      </section>

      <section className="detail-grid">
        <article className="detail-card">
          <p className="eyebrow">Key policy questions answered</p>
          <ul className="detail-list">
            {review.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </article>
        <article className="detail-card">
          <p className="eyebrow">Basis of review</p>
          <ul className="detail-list">
            {review.basis.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <CtaStrip
        eyebrow="Next review"
        title="Browse the review index or inspect the scoring model directly."
        body="Each review is intended to stay anchored to the same public framework so scores remain interpretable over time."
        primary={{ href: "/reviews", label: "Back to Reviews" }}
        secondary={{ href: "/framework", label: "View the Framework" }}
      />
    </div>
  );
}
