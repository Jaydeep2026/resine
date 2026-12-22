import LazyImage from "../LazyImage/LazyImage";

import { useRef, useState } from "react";
import Lightbox from "../Lightbox/Lightbox";
import useParallax from "../../hooks/useParallax";
import "./CertificationsSection.css";

export default function CertificationsSection({ data }) {
  const { title, text, items } = data;

  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

  useParallax(sectionRef);

  const slides = items.map((item) => ({
    src: item.certificate,
    title: item.title,
    caption: `Received on ${item.date}`,
  }));

  return (
    <section className="ce" ref={sectionRef}>
      <div className="container ce__inner">
        <span className="ce__shape">
          <LazyImage
            loading="lazy"
            decoding="async"
            src="/images/shape/shape.png"
            alt=""
            aria-hidden="true"
          />
        </span>

        <header
          className="ce__head"
          data-reveal="up"
        >
          <h2 className="ce__title">{title}</h2>
          <p className="ce__text">{text}</p>
        </header>

        <ul
          className="ce__grid"
          data-reveal-group="0.15"
        >
          {items.map((item, index) => (
            <li
              className="ce__card"
              key={item.id}
              data-reveal="up"
            >
              <div className="ce__badge">
                <LazyImage
                  src={item.badge}
                  alt={item.title}
                />
              </div>

              <div className="ce__body">
                <h3 className="ce__name">
                  {item.title}
                </h3>

                <p className="ce__date">
                  Received on {item.date}
                </p>

                <button
                  type="button"
                  className="ce__view"
                  onClick={() => setActive(index)}
                >
                  <LazyImage
                    loading="lazy"
                    decoding="async"
                    src="/images/Eye.svg"
                    alt=""
                  />

                  View Certificate
                </button>
              </div>

              <span className="ce__notch" />
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        items={slides}
        index={active}
        onClose={() => setActive(null)}
        onChange={setActive}
      />
    </section>
  );
}
