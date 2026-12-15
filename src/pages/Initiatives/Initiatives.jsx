import PageHero from "../../components/PageHero/PageHero";
import InitiativeCarousel from "../../components/InitiativeCarousel/InitiativeCarousel";
import ImpactSection from "../../components/ImpactSection/ImpactSection";
import PillarsSection from "../../components/PillarsSection/PillarsSection";
import GallerySection from "../../components/GallerySection/GallerySection";
import StoriesSection from "../../components/StoriesSection/StoriesSection";
import { initiativesPage } from "../../data/initiativesPage";

export default function Initiatives() {
 const { hero, slides, impact, gallery, stories, pillars } = initiativesPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Initiatives" }]}
        title={hero.title}
        text={hero.text}
        textWidth="48rem"
      />
      <InitiativeCarousel slides={slides} />
      <ImpactSection data={impact} />
      <PillarsSection data={pillars} />
      <GallerySection data={gallery} />
      <StoriesSection data={stories} />
    </>
  );
}