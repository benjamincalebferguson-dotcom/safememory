import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Terms"
        title="Terms placeholder."
        description="This placeholder reserves the route for future terms and trust mark usage guidance if Safe Memory introduces more formal review or certification pathways."
      />
      <EditorialImage
        src="/images/brand/primary-logo.png"
        alt="The Safe Memory primary logo"
        eyebrow="Future trust mark guidance"
        title="Terms can later cover certification usage, review methodology changes, and mark permissions."
        body="For now, the page acts as a structural placeholder while keeping the design system consistent."
      />
    </div>
  );
}
