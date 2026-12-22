
import { useState } from "react";
import useSwipe from "../../hooks/useSwipe";
import { FaLinkedin } from "react-icons/fa";
import "./InitiativeCarousel.css";

function SlideLink({ link }) {
  const extra = link.external
    ? { target: "_blank", rel: "noreferrer" }
    : {};

  const isLinkedIn = link.href.includes("linkedin.com");

  return (
    <a
      className="ic__link"
      href={link.href}
      download={link.download ? true : undefined}
      {...extra}
    >
      {isLinkedIn ? (
        <FaLinkedin
          className="ic__li"
          aria-hidden="true"
        />
      ) : (
        <img
          loading="lazy"
          decoding="async"
          src={link.icon}
          alt=""
          aria-hidden="true"
        />
      )}

      {link.label}
    </a>
  );
}

export default function InitiativeCarousel({ slides }) {
  const [index, setIndex] = useState(0);

  const total = slides.length;

  const go = (step) => {
    if (!total) return;

    setIndex(
      (current) => (current + step + total) % total
    );
  };

  const swipe = useSwipe(go);

  if (!total) return null;

  return (
    <section className="ic">
      <div className="container">
        <div
          className="ic__card"
          data-reveal="up"
          {...swipe}
        >
          <div className="ic__slides">
            {slides.map((slide, i) => (
              <article
                key={slide.id}
                className={`ic__slide ${
                  slide.type === "partner"
                    ? "ic__slide--partner"
                    : ""
                } ${i === index ? "is-active" : ""}`}
                aria-hidden={i !== index}
              >
                <div className="ic__left">
                  {slide.type === "quote" ? (
                    <>
                      <svg
                        className="ic__mark"
                        viewBox="0 0 94 60"
                        aria-hidden="true"
                      >
                        <path d="M0 60V30C0 10 10 2 28 0l3 9C20 12 16 18 16 26h22v34z" />
                        <path d="M54 60V30C54 10 64 2 82 0l3 9C74 12 70 18 70 26h22v34z" />
                      </svg>

                      <div className="ic__body">
                        <blockquote className="ic__quote">
                          {slide.quote}
                        </blockquote>

                        <p className="ic__name">
                          {slide.name}
                        </p>

                        <p className="ic__role">
                          {slide.role}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="ic__body ic__body--partner">
                      <h2 className="ic__heading">
                        <span className="ic__eyebrow">
                          {slide.eyebrow}
                        </span>

                        <strong className="ic__title">
                          {slide.title}
                        </strong>
                      </h2>

                      <p className="ic__desc">
                        {slide.text}
                      </p>
                    </div>
                  )}
                </div>

                <div className="ic__right">
                  <img
                    loading="lazy"
                    decoding="async"
                    className="ic__badge"
                    src={slide.badge.src}
                    alt={slide.badge.alt}
                  />

                  <SlideLink link={slide.link} />
                </div>
              </article>
            ))}
          </div>

          <span
            className="ic__notch"
            aria-hidden="true"
          />
        </div>

        <div className="ic__nav">
          <button
            type="button"
            className="ic__btn"
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                d="M20 12H5M11 6l-6 6 6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <span className="ic__count">
            {index + 1}/{total}
          </span>

          <button
            type="button"
            className="ic__btn"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                d="M4 12h15M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
