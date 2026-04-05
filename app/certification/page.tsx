import { CtaStrip } from "@/components/cta-strip";
import { BrandLogo } from "@/components/brand-logo";
import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "Certification",
  description:
    "Safe Memory Certification is being developed as a future trust mark for products that align with the public framework.",
};

export default function CertificationPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Certification"
        title="A future certification path built on the same public framework."
        description="Safe Memory Certification is intended to identify products that clearly align with Safe Memory principles and scoring expectations. The certification pathway is being developed and is not presented as fully operational today."
      />

      <section className="detail-grid">
        {[
          "Clear ownership practices",
          "Defined export pathways",
          "Transparent storage model",
          "Understandable contribution handling",
          "Low lock-in dependence",
          "User-respecting memorial architecture",
        ].map((item) => (
          <article key={item} className="detail-card">
            <p className="eyebrow">What certification should mean</p>
            <h3>{item}</h3>
          </article>
        ))}
      </section>

      <section className="detail-grid">
        <article className="detail-card detail-card--centered">
          <p className="eyebrow">Primary logo</p>
          <BrandLogo variant="full" className="brand-logo--panel" />
          <p className="card-copy">
            The core identity can remain calm and understated while the
            certification model is still being developed.
          </p>
        </article>
        <article className="detail-card detail-card--centered">
          <p className="eyebrow">Brand mark</p>
          <BrandLogo variant="mark" className="brand-logo--mark-panel" />
          <p className="card-copy">
            The mark can support future trust mark applications, compact footer
            placements, and smaller certification references.
          </p>
        </article>
      </section>

      <EditorialImage
        src="/images/brand/primary-logo.png"
        alt="The Safe Memory full logo with the Secure. Preserve. Cherish. tagline"
        eyebrow="Brand system"
        title="Your supplied logo now anchors the website branding."
        body="The site has been switched away from the older sheet-based logo treatment and onto the newer Safe Memory identity."
      />

      <section className="policy-panel">
        <p className="eyebrow">Early-stage honesty</p>
        <h2>Certification is being developed.</h2>
        <p className="section-copy">
          The current framework is public and open. Formal certification
          pathways, trust mark usage rules, application processes, and public
          certification listings may be introduced over time.
        </p>
      </section>

      <CtaStrip
        eyebrow="In the meantime"
        title="The public standard and review framework are already available."
        body="The first responsibility is making the criteria clear. Certification only becomes credible when the underlying framework is already inspectable."
        primary={{ href: "/standard", label: "Read the Standard" }}
        secondary={{ href: "/reviews", label: "Browse Reviews" }}
      />
    </div>
  );
}
