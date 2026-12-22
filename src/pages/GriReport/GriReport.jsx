import LazyImage from "../../components/LazyImage/LazyImage";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import PdfViewer from "../../components/PdfViewer/PdfViewer";
import { griReportPage } from "../../data/griReportPage";
import "./GriReport.css";

export default function GriReport() {
  const { title, button, pdf } = griReportPage;

  return (
    <section className="gri">
      <div className="container">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="sr-only">{title}</h1>

        <div className="gri__action" data-reveal="up" data-delay="0.1">
          <a className="gri__download" href={pdf} download>
            <LazyImage loading="eager" src="/images/icons/download.svg" alt="" />
            {button}
          </a>
        </div>

        <div className="gri__viewer" data-reveal="up" data-delay="0.2">
          <PdfViewer url={pdf} />
        </div>
      </div>
    </section>
  );
}