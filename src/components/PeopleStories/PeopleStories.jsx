import LazyImage from "../LazyImage/LazyImage";

import { useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useSwipe from "../../hooks/useSwipe";
import "./PeopleStories.css";

const Quote = () => (
  <svg
    className="pst__mark"
    viewBox="0 0 40 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M0 32V19.2C0 8.4 6 1.6 16 0l1.6 4.8C12 6.4 9.6 10 9.2 14H16v18H0zm22.4 0V19.2C22.4 8.4 28.4 1.6 38.4 0L40 4.8c-5.6 1.6-8 5.2-8.4 9.2h6.8v18H22.4z" />
  </svg>
);

export default function PeopleStories({ data }) {
  const { title, text, items } = data;

  const [index, setIndex] = useState(0);

  const max = Math.max(0, items.length - 1);
  const current = Math.min(index, max);

  const go = (step) => {
    setIndex((i) =>
      Math.min(max, Math.max(0, i + step))
    );
  };

  const swipe = useSwipe(go);

  if (!items.length) return null;

  return (
    <section className="pst">
      <div className="container">
        <header
          className="pst__head"
          data-reveal="up"
        >
          <h2 className="pst__title">{title}</h2>
          <p className="pst__text">{text}</p>
        </header>

        <div
          className="pst__viewport"
          data-reveal="up"
          data-delay="0.1"
          {...swipe}
        >
          <ul
            className="pst__track"
            style={{
              transform: `translateX(${current * -100}%)`,
            }}
          >
            {items.map((item, i) => (
              <li
                className="pst__slide"
                key={item.id}
                aria-hidden={i !== current}
              >
                <article className="pst__card">
                  <div className="pst__content">
                    <Quote />

                    <div className="pst__body">
                      <p className="pst__quote">
                        {item.quote}
                      </p>

                      <p className="pst__name">
                        {item.name}
                      </p>

                      <p className="pst__role">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="pst__photo">
                    <LazyImage
                      src={item.photo}
                      alt={item.name}
                    />
                  </div>

                  <span
                    className="pst__notch"
                    aria-hidden="true"
                  />
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="pst__controls">
          <CarouselControls
            onPrev={() => go(-1)}
            onNext={() => go(1)}
            canPrev={current > 0}
            canNext={current < max}
          >
            {current + 1}/{items.length}
          </CarouselControls>
        </div>
      </div>
    </section>
  );
}
