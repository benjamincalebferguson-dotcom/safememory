import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { footerLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="eyebrow">Safe Memory</p>
          <BrandLogo variant="full" className="site-footer__logo" />
          <p className="footer-lead">
            A public memorial trust framework for ownership, portability,
            transparency, and long-term family control.
          </p>
        </div>
        <div className="footer-links">
          {footerLinks.map((item) => (
            <Link key={item.href} href={item.href} className="footer-link">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© 2026 Safe Memory. Built as a public-interest memorial framework.</p>
        <p>Memorial Agent may be evaluated against the same public standard.</p>
      </div>
    </footer>
  );
}
