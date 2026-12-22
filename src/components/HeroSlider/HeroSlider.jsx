import LazyImage from "../LazyImage/LazyImage";

import { useState, useEffect } from "react";
import Spotlight from "../Spotlight/Spotlight";
import { heroSlides } from "../../data/content";
import "./HeroSlider.css";

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(
        (current) => (current + 1) % heroSlides.length
      );
    }, 6000);

    return () => clearInterval(timer);
  }, [active]);

  return (
    <section className="hero container">
      <div className="hero__card">
        <div className="hero__slides">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero__slide ${
                index === active ? "is-active" : ""
              }`}
            >
              <LazyImage
                className="hero__img"
                src={slide.img}
                alt={slide.title}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />

              <div className="hero__shade" />

              <div className="hero__content">
                <h1 className="hero__title">
                  {slide.title}
                </h1>

                <h2 className="hero__sub">
                  {slide.sub}
                </h2>

                <p className="hero__text">
                  {slide.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Spotlight />
      </div>
    </section>
  );
}
