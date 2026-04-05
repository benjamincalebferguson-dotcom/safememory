import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/editorial-image";
import { formatDisplayDate, getJournalEntryBySlug, journalEntries } from "@/lib/site-data";

type JournalPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: JournalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    return { title: "Article not found" };
  }

  return {
    title: entry.title,
    description: entry.summary,
  };
}

export default async function JournalDetailPage({ params }: JournalPageProps) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="article-shell">
      <section className="page-intro">
        <div className="page-intro__copy">
          <p className="eyebrow">{entry.kicker}</p>
          <h1 className="page-title">{entry.title}</h1>
          <p className="page-lead">{entry.summary}</p>
          <div className="article-meta">
            <span>{formatDisplayDate(entry.publishedOn)}</span>
            <span>{entry.readingTime}</span>
          </div>
        </div>
        <aside className="page-intro__panel">
          <div className="page-intro__panel-ring" />
          <p>Safe Memory publishes fewer, clearer pieces so the site remains useful and credible.</p>
        </aside>
      </section>

      <section className="article-prose">
        <EditorialImage
          src={entry.image.src}
          alt={entry.image.alt}
          eyebrow="Article image"
          title={entry.title}
          body={entry.summary}
        />
        {entry.sections.map((section) => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </section>
    </article>
  );
}
