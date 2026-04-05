import Link from "next/link";

type CtaStripProps = {
  eyebrow: string;
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
};

export function CtaStrip({
  eyebrow,
  title,
  body,
  primary,
  secondary,
}: CtaStripProps) {
  return (
    <section className="cta-strip">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
        <p className="section-copy">{body}</p>
      </div>
      <div className="button-row">
        <Link href={primary.href} className="button button--solid">
          {primary.label}
        </Link>
        {secondary ? (
          <Link href={secondary.href} className="button button--outline">
            {secondary.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
