import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "About",
  description:
    "Why Safe Memory exists, what it aims to improve in memorial technology, and how it relates transparently to Memorial Agent.",
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="About Safe Memory"
        title="Why Safe Memory exists."
        description="Memorial technology deserves clearer trust standards. Families should not need to become legal and technical specialists to understand what happens to their memories, contributions, and access rights."
      />

      <section className="detail-grid">
        <article className="detail-card">
          <p className="eyebrow">Category improvement</p>
          <h3>Safe Memory exists to clarify the trust questions.</h3>
          <p className="card-copy">
            The framework is designed to make ownership, portability,
            contribution control, permissions, and continuity easier to
            evaluate in public.
          </p>
        </article>
        <article className="detail-card">
          <p className="eyebrow">Founder transparency</p>
          <h3>The project is connected to the founder of Memorial Agent.</h3>
          <p className="card-copy">
            That connection should be stated plainly. The purpose of Safe Memory
            is broader than one product and is intended to improve the category
            rather than disguise product marketing as neutral authority.
          </p>
        </article>
      </section>

      <EditorialImage
        src="/images/8b908263-5b14-409c-839a-95b5452b0737.jpeg"
        alt="An older man and a child sitting together on a bench overlooking the sea at sunset"
        eyebrow="Why it exists"
        title="The framework is motivated by memory, stewardship, and long-term dignity."
        body="Used carefully, editorial imagery can reinforce the site’s human context without overwhelming the standards work."
      />

      <CtaStrip
        eyebrow="Use the framework"
        title="The clearest way to understand Safe Memory is to read the standard or inspect a review."
        body="The framework is meant to be useful in public. It should stand or fall on whether it helps families, builders, and researchers ask better questions."
        primary={{ href: "/standard", label: "Read the Standard" }}
        secondary={{ href: "/reviews", label: "Browse Reviews" }}
      />
    </div>
  );
}
