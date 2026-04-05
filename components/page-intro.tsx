import type { HeroLink } from "@/lib/site-data";
import Link from "next/link";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
  links?: HeroLink[];
};

export function PageIntro({
  eyebrow,
  title,
  description,
  accent,
  links,
}: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="page-intro__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">
          {title}
          {accent ? <span className="page-title__accent"> {accent}</span> : null}
        </h1>
        <p className="page-lead">{description}</p>
        {links?.length ? (
          <div className="button-row">
            {links.map((link) => (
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
        ) : null}
      </div>
      <div className="page-intro__panel">
        <div className="page-intro__panel-ring" />
        <p>
          Safe Memory is designed to make memorial technology legible before a
          family has to trust it.
        </p>
      </div>
    </section>
  );
}
