import PageHero from "../../components/PageHero/PageHero";
import LabSection from "../../components/LabSection/LabSection";
import PeopleStories from "../../components/PeopleStories/PeopleStories";
import CareersGallery from "../../components/CareersGallery/CareersGallery";
import { careersPage } from "../../data/careersPage";
import { careersGallery } from "../../data/careersGallery";
import ContactSection from "../../components/ContactSection/ContactSection";

export default function Careers() {
  const { hero, benefits, stories } = careersPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Careers" }]}
        title={hero.title}
        text={hero.text}
        textWidth="62rem"
      />
      <LabSection data={benefits} />
      <PeopleStories data={stories} />
      <CareersGallery data={careersGallery} />
      <ContactSection variant="career" />
    </>
  );
}