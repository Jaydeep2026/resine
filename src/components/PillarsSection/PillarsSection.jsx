import LazyImage from "../LazyImage/LazyImage";

import { useRef } from "react";
import useParallax from "../../hooks/useParallax";
import "./PillarsSection.css";

export default function PillarsSection({ data }) {
  const { title, text, decor, items } = data;

  const sectionRef = useRef(null);

  useParallax(sectionRef);

  return (
    <section className="pl" ref={sectionRef}>
      <span
        className="pl__shape"
        aria-hidden="true"
      >
        <LazyImage
          loading="lazy"
          decoding="async"
          src="/images/shape/shape-1.png"
          alt=""
        />
      </span>

      <div className="container">
        <header
          className="pl__head"
          data-reveal="up"
        >
          <h2 className="pl__title">{title}</h2>
          <p className="pl__text">{text}</p>
        </header>

        <ul
          className="pl__grid"
          data-reveal-group="0.12"
        >
          {items.map((item) => (
            <li
              className="pl__card"
              key={item.title}
              data-reveal="up"
            >
              <LazyImage
                loading="lazy"
                decoding="async"
                className="pl__decor"
                src={decor}
                alt=""
                aria-hidden="true"
              />

              <span className="pl__icon">
                <LazyImage loading="lazy" decoding="async" src={item.icon} alt="" />
              </span>

              <h3 className="pl__name">
                {item.title}
              </h3>

              <p className="pl__desc">
                {item.text}
              </p>

              <span
                className="pl__notch"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
