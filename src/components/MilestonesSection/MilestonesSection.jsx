import LazyImage from "../LazyImage/LazyImage";

import { useRef, useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useParallax from "../../hooks/useParallax";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./MilestonesSection.css";

const COUNTS = {
  desktop: 5,
  tablet: 3,
  mobile: 2,
};

export default function MilestonesSection({ data }) {
  const { title, text, items } = data;

  const sectionRef = useRef(null);
  const visible = useVisibleCount(COUNTS);

  const [index, setIndex] = useState(0);

  useParallax(sectionRef);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);

  const go = (step) => {
    setIndex(Math.min(max, Math.max(0, current + step)));
  };

  const swipe = useSwipe(go);

  return (
    <section className="ms" ref={sectionRef}>
      <div className="container ms__inner">
        <span className="ms__shape">
          <LazyImage
            loading="lazy"
            decoding="async"
            src="/images/shape/shape-1.png"
            alt=""
            aria-hidden="true"
          />
        </span>

        <header
          className="ms__head"
          data-reveal="up"
        >
          <h2 className="ms__title">{title}</h2>
          <p className="ms__text">{text}</p>
        </header>

        <div
          className="ms__viewport"
          style={{
            "--i": current,
            "--n": visible,
          }}
          data-reveal="up"
          data-delay="0.15"
          {...swipe}
        >
          <ul className="ms__track">
            {items.map((item) => (
              <li
                className="ms__item"
                key={item.year}
              >
                <figure className="ms__card">
                  <LazyImage
                    src={item.image}
                    alt={`${item.year}: ${item.text}`}
                  />

                  <span className="ms__notch" />
                </figure>

                <div
                  className="ms__axis"
                  aria-hidden="true"
                />

                <h3 className="ms__year">
                  {item.year}
                </h3>

                <p className="ms__desc">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="ms__controls"
          data-reveal="up"
          data-delay="0.25"
        >
          <CarouselControls
            onPrev={() => go(-1)}
            onNext={() => go(1)}
            canPrev={current > 0}
            canNext={current < max}
          >
            {current + 1}/{max + 1}
          </CarouselControls>
        </div>
      </div>
    </section>
  );
}
