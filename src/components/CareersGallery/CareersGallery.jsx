import LazyImage from "../LazyImage/LazyImage";

import { useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./CareersGallery.css";

const COUNTS = {
  desktop: 0,
  tablet: 0,
  mobile: 1,
};

export default function CareersGallery({ data }) {
  const { title, text, items } = data;

  const visible = useVisibleCount(COUNTS);
  const isSlider = visible > 0;

  const [index, setIndex] = useState(0);

  const max = isSlider
    ? Math.max(0, items.length - visible)
    : 0;

  const current = Math.min(index, max);

  const go = (step) => {
    setIndex(
      Math.min(max, Math.max(0, current + step))
    );
  };

  const swipe = useSwipe(go);

  return (
    <section className="cgl">
      <div className="container">
        <header
          className="cgl__head"
          data-reveal="up"
        >
          <h2 className="cgl__title">{title}</h2>
          <p className="cgl__text">{text}</p>
        </header>

        <div
          className={`cgl__viewport ${
            isSlider ? "is-slider" : ""
          }`}
          style={
            isSlider
              ? {
                  "--i": current,
                  "--n": visible,
                }
              : undefined
          }
          data-reveal="up"
          data-delay="0.1"
          {...(isSlider ? swipe : {})}
        >
          <ul className="cgl__list">
            {items.map((item) => (
              <li
                className="cgl__item"
                key={item.id}
              >
                <figure className="cgl__card">
                  <LazyImage
                    src={item.image}
                    alt={item.caption}
                  />

                  <figcaption className="cgl__caption">
                    {item.caption}
                  </figcaption>

                  <span
                    className="cgl__notch"
                    aria-hidden="true"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </div>

        {isSlider && max > 0 && (
          <div className="cgl__controls">
            <CarouselControls
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              canPrev={current > 0}
              canNext={current < max}
            >
              {current + 1}/{max + 1}
            </CarouselControls>
          </div>
        )}
      </div>
    </section>
  );
}
