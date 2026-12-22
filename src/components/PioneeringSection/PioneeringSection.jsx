import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { pioneering } from "../../data/content";
import "./PioneeringSection.css";

function Arrow({ dir }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === "left" ? (
        <path d="M19 12H5M11 6l-6 6 6 6" />
      ) : (
        <path d="M5 12h14M13 6l6 6-6 6" />
      )}
    </svg>
  );
}

export default function PioneeringSection() {
  const { title, text, slides } = pioneering;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const ref = useRef(null);
  const slideCount = slides.length;

  const next = () => {
    setActive((current) => (current + 1) % slideCount);
  };

  const prev = () => {
    setActive(
      (current) => (current - 1 + slideCount) % slideCount
    );
  };

  useEffect(() => {
    if (paused || slideCount <= 1) return;

    const timer = setTimeout(() => {
      setActive(
        (current) => (current + 1) % slideCount
      );
    }, 6000);

    return () => clearTimeout(timer);
  }, [active, paused, slideCount]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let frameId;

    const updatePosition = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const progress =
        (viewportHeight / 2 -
          (rect.top + rect.height / 2)) /
        (viewportHeight / 2 + rect.height / 2);

      element.style.setProperty(
        "--py",
        Math.max(-1, Math.min(1, progress)).toFixed(3)
      );
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      className={`pt ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <span className="pt__shape" aria-hidden="true">
        <LazyImage
          loading="lazy"
          decoding="async"
          src="/images/shape/shape-4.webp"
          alt=""
        />
      </span>

      <div className="container pt__inner">
        <div className="pt__head">
          <h2 className="pt__title">{title}</h2>
          <p className="pt__text">{text}</p>
        </div>

        <div
          className="pt__wrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="pt__slider">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`pt__slide ${
                  index === active ? "is-active" : ""
                }`}
                aria-hidden={index !== active}
              >
                <LazyImage
                  loading="lazy"
                  decoding="async"
                  className="pt__img"
                  src={slide.img}
                  alt={slide.title}
                />

                <div className="pt__content">
                  <h3 className="pt__slide-title">
                    {slide.title}
                  </h3>

                  <p className="pt__caption">
                    {slide.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <span
            className="pt__notch"
            aria-hidden="true"
          />
        </div>

        {slideCount > 1 && (
          <div className="pt__controls">
            <button
              type="button"
              className="pt__arrow"
              onClick={prev}
              aria-label="Previous slide"
            >
              <Arrow dir="left" />
            </button>

            <div className="pt__dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={
                    index === active ? "is-active" : ""
                  }
                  onClick={() => setActive(index)}
                  aria-label={`Slide ${index + 1}`}
                  aria-current={
                    index === active ? "true" : undefined
                  }
                />
              ))}
            </div>

            <button
              type="button"
              className="pt__arrow"
              onClick={next}
              aria-label="Next slide"
            >
              <Arrow dir="right" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
