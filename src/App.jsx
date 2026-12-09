import Header from "./components/Header/Header";
import HeroSlider from "./components/HeroSlider/HeroSlider";
import Footer from "./components/Footer/Footer";
import ScrollTopButton from "./components/ScrollTopButton/ScrollTopButton";
import AboutSection from "./components/AboutSection/AboutSection";
import ExpertiseSection from "./components/ExpertiseSection/ExpertiseSection";
import LeadersSection from "./components/LeadersSection/LeadersSection";

export default function App() {
  return (
    <>
      <Header />
      <main><HeroSlider /></main>
      <AboutSection />
      <ExpertiseSection />
      <LeadersSection />
      <Footer />
      <ScrollTopButton />
    </>
  );
}
