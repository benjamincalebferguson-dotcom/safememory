import Link from "next/link";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";
import { formatDisplayDate, journalEntries } from "@/lib/site-data";

export const metadata = {
  title: "Journal",
  description:
    "Original writing from Safe Memory on memorial lock-in, archive portability, continuity, and trust in memorial technology.",
};

export default function JournalPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Journal and updates"
        title="Fewer pieces, higher rigor."
        description="Safe Memory is designed for original analysis, framework updates, and review methodology work rather than high-volume content. The journal is intentionally limited and editorial in tone."
      />

      <section className="journal-grid">
        {journalEntries.map((entry) => (
          <article key={entry.slug} className="journal-card">
            <p className="eyebrow">{entry.kicker}</p>
            <h3>{entry.title}</h3>
            <p className="card-copy">{entry.summary}</p>
            <div className="article-meta">
              <span>{formatDisplayDate(entry.publishedOn)}</span>
              <span>{entry.readingTime}</span>
            </div>
            <div className="button-row">
              <Link href={`/journal/${entry.slug}`} className="button button--outline">
                Read Article
              </Link>
            </div>
          </article>
        ))}
      </section>

      <EditorialImage
        src="/images/Gemini_Generated_Image_jzrbj3jzrbj3jzrb.png"
        alt="A couple sitting together in a softly lit living room"
        eyebrow="Editorial standard"
        title="The journal should feel like original analysis, not content volume."
        body="Images support the editorial tone, but the authority of the page should come from the quality of the thinking."
      />
    </div>
  );
}
