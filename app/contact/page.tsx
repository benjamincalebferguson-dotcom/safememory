import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "Contact",
  description:
    "Contact Safe Memory for general enquiries, media, builder interest, review requests, certification interest, or framework feedback.",
};

const contactCategories = [
  "General inquiry",
  "Media or press",
  "Builder interest",
  "Memorial platform review request",
  "Certification interest",
  "Framework feedback",
];

export default function ContactPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Contact"
        title="Contact Safe Memory."
        description="The first version of the site keeps contact simple. If you want to discuss the framework, request a review, or express certification or builder interest, use the details below."
      />

      <section className="contact-grid">
        <article className="contact-card">
          <p className="eyebrow">Inquiry types</p>
          <ul className="detail-list">
            {contactCategories.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="contact-card">
          <p className="eyebrow">Contact details</p>
          <div className="contact-methods">
            <p className="card-copy">
              Email: <a href="mailto:hello@safememory.org">hello@safememory.org</a>
            </p>
            <p className="card-copy">
              Press: <a href="mailto:press@safememory.org">press@safememory.org</a>
            </p>
            <p className="card-copy">
              For review requests, include the platform name, public URL, and
              any relevant policy links.
            </p>
          </div>
        </article>
        <article className="contact-card">
          <p className="eyebrow">Note</p>
          <h3>Simple now by design.</h3>
          <p className="card-copy">
            A fuller submission workflow can be added later for review requests,
            certification applications, and framework feedback. The first
            version keeps the contact path clear and lightweight.
          </p>
        </article>
      </section>

      <EditorialImage
        src="/images/a459c9c7-8c96-483f-a00e-7e6e17def268.jpg"
        alt="A memorial photo table with a privacy control interface"
        eyebrow="Contact themes"
        title="Most enquiries will sit around privacy, continuity, review requests, and trust signals."
        body="The visual language stays aligned with the framework: calm, specific, and focused on stewardship."
      />
    </div>
  );
}
