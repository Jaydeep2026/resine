import LazyImage from "../LazyImage/LazyImage";
import { Link } from "react-router-dom";
import "./PageHero.css";

export default function PageHero({
  crumbs = [],
  title,
  text,
  image,
  textWidth,
  variant,
  children,
}) {
  return (
    <section className={`ph ${variant ? `ph--${variant}` : ""}`}>
      <div className="container">
        <nav className="ph__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label} className="ph__crumb">
              <span className="ph__dot" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to}>{crumb.label}</Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <header className="ph__head">
          <h1 className="ph__title" data-reveal="up">
            {title}
          </h1>
          {text && (
            <p
              className="ph__text"
              data-reveal="up"
              data-delay="0.1"
              style={textWidth ? { maxWidth: textWidth } : undefined}
            >
              {text}
            </p>
          )}
        </header>

        {image && (
          <div className="ph__media" data-reveal="up" data-delay="0.15">
            <LazyImage
              src={image}
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <span className="ph__notch" aria-hidden="true" />
          </div>
        )}

        {children && (
          <div className="ph__extra" data-reveal="up" data-delay="0.25">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}