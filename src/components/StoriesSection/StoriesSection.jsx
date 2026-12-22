import LazyImage from "../LazyImage/LazyImage";

import { useRef, useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useParallax from "../../hooks/useParallax";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./StoriesSection.css";

const COUNTS = {
  desktop: 3,
  tablet: 2,
  mobile: 1,
};

export default function StoriesSection({ data }) {
  const { title, text, items } = data;

  const sectionRef = useRef(null);
  const visible = useVisibleCount(COUNTS);

  const [index, setIndex] = useState(0);

  useParallax(sectionRef);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);

  const go = (step) => {
    setIndex(
      Math.min(max, Math.max(0, current + step))
    );
  };

  const swipe = useSwipe(go);

  return (
    <section className="sty" ref={sectionRef}>
      <span
        className="sty__shape"
        aria-hidden="true"
      >
        <LazyImage
          loading="lazy"
          decoding="async"
          src="/images/shape/shape-4.png"
          alt=""
        />
      </span>

      <div className="container">
        <header
          className="sty__head"
          data-reveal="up"
        >
          <h2 className="sty__title">{title}</h2>
          <p className="sty__text">{text}</p>
        </header>

        <div
          className="sty__viewport"
          style={{
            "--i": current,
            "--n": visible,
          }}
          data-reveal="up"
          data-delay="0.15"
          {...swipe}
        >
          <ul className="sty__track">
            {items.map((item) => (
              <li
                className="sty__item"
                key={item.id}
              >
                <a
                  className="sty__card"
                  href={item.href}
                >
                  <div className="sty__media">
                    <LazyImage
                      className="sty__img"
                      src={item.img}
                      alt=""
                    />
                  </div>

                  <div className="sty__body">
                    <span className="sty__tag">
                      {item.tag}
                    </span>

                    <h3 className="sty__name">
                      {item.title}
                    </h3>

                    <p className="sty__meta">
                      {item.date}

                      <i
                        className="sty__dot"
                        aria-hidden="true"
                      />

                      {item.read}
                    </p>
                  </div>

                  <span
                    className="sty__notch"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {max > 0 && (
          <div className="sty__controls">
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
