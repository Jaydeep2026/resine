import LazyImage from "../../components/LazyImage/LazyImage";
import PageHero from "../../components/PageHero/PageHero";
import ProductCatalog from "../../components/ProductCatalog/ProductCatalog";
import { productsPage } from "../../data/productsPage";
import "./Products.css";

export default function Products() {
  const { hero, brochure, catalog } = productsPage;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Products" }]}
        title={hero.title}
        text={hero.text}
        textWidth="56rem"
        image={hero.image}
        variant="wide"
      >
        {/* <a className="prod__brochure" href={brochure.href} download>
          <LazyImage loading="eager" src="/images/icons/download.svg" alt="" />
          {brochure.label}
        </a> */}
      </PageHero>
      <ProductCatalog data={catalog} />
    </>
  );
}