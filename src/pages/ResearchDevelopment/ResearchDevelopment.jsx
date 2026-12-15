import PageHero from "../../components/PageHero/PageHero";
import LabSection from "../../components/LabSection/LabSection";
import { researchPage } from "../../data/researchPage";
import LeadersSection from "../../components/LeadersSection/LeadersSection";
import RecentProducts from "../../components/RecentProducts/RecentProducts";
import CertifiedSection from "../../components/CertifiedSection/CertifiedSection";

export default function ResearchDevelopment() {
  const { hero, lab, leaders, products, certified } = researchPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Research & Development" }]}
        title={hero.title}
        text={hero.text}
        image={hero.image}
        textWidth="62rem"
      />
      <LabSection data={lab} />
      <LeadersSection data={leaders} />
      <RecentProducts data={products} />
      <CertifiedSection data={certified} />
    </>
  );
}