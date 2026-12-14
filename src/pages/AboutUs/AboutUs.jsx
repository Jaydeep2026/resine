import PageHero from "../../components/PageHero/PageHero";
import StatsStrip from "../../components/StatsStrip/StatsStrip";
import MilestonesSection from "../../components/MilestonesSection/MilestonesSection";
import CertificationsSection from "../../components/CertificationsSection/CertificationsSection";
import ReachSection from "../../components/ReachSection/ReachSection";
import { aboutPage } from "../../data/aboutPage";

export default function AboutUs() {
  const { hero, stats, milestones, certifications, reach } = aboutPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "About us" }]}
        title={hero.title}
        text={hero.text}
        image={hero.image}
      />
      <StatsStrip items={stats} />
      <MilestonesSection data={milestones} />
      <CertificationsSection data={certifications} />
      <ReachSection data={reach} />
    </>
  );
}