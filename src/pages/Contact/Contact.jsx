
import PageHero from "../../components/PageHero/PageHero";
import ContactSection from "../../components/ContactSection/ContactSection";
import DistributorsSection from "../../components/DistributorsSection/DistributorsSection";
import { contactPage } from "../../data/contactPage";

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact Us" }]}
      />

      <ContactSection />
      <DistributorsSection data={contactPage} />
    </>
  );
}
