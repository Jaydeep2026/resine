import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Placeholder from "./pages/Placeholder/Placeholder";
import VisionValues from "./pages/VisionValues/VisionValues";
import Leadership from "./pages/Leadership/Leadership";
import Initiatives from "./pages/Initiatives/Initiatives";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="vision-values" element={<VisionValues />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="initiatives" element={<Initiatives />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}