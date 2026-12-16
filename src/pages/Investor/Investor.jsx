import PageHero from "../../components/PageHero/PageHero";
import InvestorReports from "../../components/InvestorReports/InvestorReports";
import InvestorConnect from "../../components/InvestorConnect/InvestorConnect";
import { investorPage } from "../../data/investorPage";

export default function Investor() {
  const { hero, reports, connect } = investorPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Investor Relations" }]}
        title={hero.title}
        text={hero.text}
        image={hero.image}
        textWidth="64rem"
      />
      <InvestorReports data={reports} />
      <InvestorConnect data={connect} />
    </>
  );
}