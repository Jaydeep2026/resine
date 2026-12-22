import LazyImage from "../LazyImage/LazyImage";

import { useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./RecentProducts.css";

const COUNTS = {
  desktop: 3,
  tablet: 2,
  mobile: 1,
};

export default function RecentProducts({ data }) {
  const { title, text, items } = data;

  const visible = useVisibleCount(COUNTS);
  const [index, setIndex] = useState(0);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);

  const go = (step) => {
    setIndex(
      Math.min(max, Math.max(0, current + step))
    );
  };

  const swipe = useSwipe(go);

  return (
    <section className="rpd">
      <div className="container">
        <header
          className="rpd__head"
          data-reveal="up"
        >
          <h2 className="rpd__title">{title}</h2>
          <p className="rpd__text">{text}</p>
        </header>

        <div
          className="rpd__viewport"
          style={{
            "--i": current,
            "--n": visible,
          }}
          data-reveal="up"
          data-delay="0.1"
          {...swipe}
        >
          <ul className="rpd__track">
            {items.map((item) => (
              <li
                className="rpd__slide"
                key={item.id}
              >
                <article className="rpd__card">
                  <div className="rpd__media">
                    <LazyImage
                      src={item.image}
                      alt={item.title}
                    />
                  </div>

                  <div className="rpd__body">
                    <h3 className="rpd__name">
                      {item.title}
                    </h3>

                    <p className="rpd__label">
                      Applications
                    </p>

                    <p className="rpd__apps">
                      {item.apps}
                    </p>
                  </div>

                  <span
                    className="rpd__notch"
                    aria-hidden="true"
                  />
                </article>
              </li>
            ))}
          </ul>
        </div>

        {max > 0 && (
          <div className="rpd__controls">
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
