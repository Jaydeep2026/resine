import PageHero from "../../components/PageHero/PageHero";
import LeaderQuote from "../../components/LeaderQuote/LeaderQuote";
import TeamSection from "../../components/TeamSection/TeamSection";
import { leadershipPage } from "../../data/leadershipPage";

export default function Leadership() {
  const { hero, quote, team } = leadershipPage;

  return (
    <>
      <PageHero crumbs={[{ label: "Leadership" }]} title={hero.title} text={hero.text} />
      <LeaderQuote data={quote} />
      <TeamSection data={team} />
    </>
  );
}