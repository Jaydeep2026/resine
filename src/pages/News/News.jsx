import PageHero from "../../components/PageHero/PageHero";
import NewsList from "../../components/NewsList/NewsList";
import { newsPage } from "../../data/newsPage";

export default function News() {
  const { hero } = newsPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "News & Updates" }]}
        title={hero.title}
        text={hero.text}
        textWidth="62rem"
      />
      <NewsList data={newsPage} />
    </>
  );
}