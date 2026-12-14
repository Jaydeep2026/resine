import PageHero from "../../components/PageHero/PageHero";
import InitiativeCarousel from "../../components/InitiativeCarousel/InitiativeCarousel";
import ImpactSection from "../../components/ImpactSection/ImpactSection";
import PillarsSection from "../../components/PillarsSection/PillarsSection";
import { initiativesPage } from "../../data/initiativesPage";

export default function Initiatives() {
  const { hero, slides, impact, pillars } = initiativesPage;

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
    </>
  );
}