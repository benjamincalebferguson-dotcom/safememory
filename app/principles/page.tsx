import { CtaStrip } from "@/components/cta-strip";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";
import {
  ContributionIcon,
  ContinuityIcon,
  ExportIcon,
  LockInIcon,
  OwnershipIcon,
  PrivacyIcon,
  TransparencyIcon,
} from "@/components/trust-icons";
import { principles } from "@/lib/site-data";

export const metadata = {
  title: "Principles",
  description:
    "The Safe Memory principles behind family ownership, portable memory, clear permissions, and dignified memorial use.",
};

export default function PrinciplesPage() {
  const icons = [
    OwnershipIcon,
    ContributionIcon,
    PrivacyIcon,
    ExportIcon,
    LockInIcon,
    TransparencyIcon,
    ContinuityIcon,
  ];

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Safe Memory Principles"
        title="Memorial technology deserves higher trust standards than ordinary software."
        description="Safe Memory begins from the view that memorial products deal with grief, family memory, and emotional permanence. That makes their design choices morally and practically different from standard engagement software."
      />

      <section className="detail-grid">
        {principles.map((principle, index) => {
          const Icon = icons[index];

          return (
          <article key={principle.title} className="detail-card">
            <Icon />
            <p className="eyebrow">Principle</p>
            <h3>{principle.title}</h3>
            <p className="card-copy">{principle.summary}</p>
          </article>
          );
        })}
      </section>

      <EditorialImage
        src="/images/Gemini_Generated_Image_jzrbj3jzrbj3jzrb.png"
        alt="A couple sitting together in a calm living room in reflective conversation"
        eyebrow="Principled design"
        title="These principles exist because memorial products carry emotional permanence."
        body="They are intended to hold the category to a higher standard than ordinary engagement software."
      />

      <section className="section-grid">
        <div className="section-block section-block--wide">
          <p className="eyebrow">Why this matters here</p>
          <h2 className="section-title">
            Memorial products carry different obligations than ordinary tools.
          </h2>
          <p className="section-copy">
            When a product stores family memories, invited contributions, and
            long-term remembrance material, its design choices affect more than
            convenience. They shape who remains in control and what becomes
            difficult to recover later.
          </p>
        </div>
      </section>

      <CtaStrip
        eyebrow="From principles to practice"
        title="The framework translates these principles into public scoring criteria."
        body="Safe Memory is meant to be inspectable. The principles matter most when they can be turned into criteria that are published, explained, and compared."
        primary={{ href: "/framework", label: "See the Framework" }}
      />
    </div>
  );
}
