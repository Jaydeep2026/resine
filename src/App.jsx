import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Placeholder from "./pages/Placeholder/Placeholder";
import VisionValues from "./pages/VisionValues/VisionValues";
import Leadership from "./pages/Leadership/Leadership";
import Initiatives from "./pages/Initiatives/Initiatives";
import ResearchDevelopment from "./pages/ResearchDevelopment/ResearchDevelopment";
import { lazy, Suspense } from "react";
import Careers from "./pages/Careers/Careers";
import News from "./pages/News/News";
import Investor from "./pages/Investor/Investor";
import Products from "./pages/Products/Products";
import LegalPrivacy from "./pages/LegalPrivacy/LegalPrivacy";
import Contact from "./pages/Contact/Contact";

const GriReport = lazy(() => import("./pages/GriReport/GriReport"));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="vision-values" element={<VisionValues />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="initiatives" element={<Initiatives />} />
        <Route path="research-development" element={<ResearchDevelopment />} />
        <Route path="gri-report" element={<Suspense fallback={null}> <GriReport /> </Suspense> }/>
        <Route path="careers" element={<Careers />} />
        <Route path="news-updates" element={<News />} />
        <Route path="products" element={<Products />} />
        <Route path="investor-relations" element={<Investor />} />
        <Route path="contact" element={<Contact />} />
        <Route path="legal-and-privacy-policy" element={<LegalPrivacy />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}