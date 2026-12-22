import HeroSlider from "../../components/HeroSlider/HeroSlider";
import AboutSection from "../../components/AboutSection/AboutSection";
import ExpertiseSection from "../../components/ExpertiseSection/ExpertiseSection";
import LeadersSection from "../../components/LeadersSection/LeadersSection";
import PioneeringSection from "../../components/PioneeringSection/PioneeringSection";
import IndustrySection from "../../components/IndustrySection/IndustrySection";
import TestimonialSection from "../../components/TestimonialSection/TestimonialSection";
import NewsSection from "../../components/NewsSection/NewsSection";
import FaqSection from "../../components/FaqSection/FaqSection";
import ContactSection from "../../components/ContactSection/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ExpertiseSection />
      <LeadersSection />
      <PioneeringSection />
      <IndustrySection />
      <TestimonialSection />
      <NewsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}