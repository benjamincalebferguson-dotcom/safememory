import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { navigation, siteName } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-brand" aria-label={`${siteName} home`}>
          <BrandLogo variant="full" className="site-brand__logo" />
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/reviews" className="button button--small button--solid">
          View Reviews
        </Link>
      </div>
    </header>
  );
}
