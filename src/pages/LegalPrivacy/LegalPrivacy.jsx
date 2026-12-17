import PageHero from "../../components/PageHero/PageHero";
import LegalPrivacySection from "../../components/LegalPrivacySection/LegalPrivacySection";
import { legalPrivacy } from "../../data/LegalPrivacy";

export default function LegalPrivacy() {
  const { title, sections } = legalPrivacy;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Legal & Privacy Policy" }]}
        title={title}
      />
      <LegalPrivacySection data={sections} />
    </>
  );
}