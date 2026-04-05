import { EditorialImage } from "@/components/editorial-image";
import { PageIntro } from "@/components/page-intro";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Privacy policy"
        title="Privacy policy placeholder."
        description="This first version includes a placeholder privacy page so the site structure is ready for a fuller policy. Safe Memory should eventually publish a clear privacy explanation that matches its own stated standards."
      />
      <EditorialImage
        src="/images/dbc31ff8-5ab6-4e28-9ac5-1acaeb891526.jpg"
        alt="A secure overlay on top of family photographs displayed on a table"
        eyebrow="Privacy clarity"
        title="Privacy language should be practical, not merely formal."
        body="This placeholder page is ready to become a fuller privacy explanation that matches the standard’s own expectations."
      />
    </div>
  );
}
