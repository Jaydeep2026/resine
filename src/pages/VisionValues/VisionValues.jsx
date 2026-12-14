import PageHero from "../../components/PageHero/PageHero";
import ValuesSection from "../../components/ValuesSection/ValuesSection";
import { visionPage } from "../../data/visionPage";

export default function VisionValues() {
  const { hero, values } = visionPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Vision & Values" }]}
        title={hero.title}
        text={hero.text}
        image={hero.image}
      />
      <ValuesSection data={values} />
    </>
  );
}