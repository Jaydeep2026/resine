import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { expertise } from "../../data/content";
import "./ExpertiseSection.css";

export default function ExpertiseSection() {
  const { title, text, dna, cards } = expertise;

  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  const ref = useRef(null);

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

  const columns = cards
    .map((_, index) =>
      index === active
        ? "minmax(0, 4.16fr)"
        : "minmax(0, 1fr)"
    )
    .join(" ");

  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActive(index);
    }
  };

  return (
    <section
      className={`ex ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container ex__inner">
        <div className="ex__head">
          <h2 className="ex__title">{title}</h2>
          <p className="ex__text">{text}</p>
        </div>

        <div
          className="ex__grid"
          style={{ "--cols": columns }}
        >
          {cards.map((card, index) => {
            const isOpen = index === active;

            return (
              <div
                key={card.id}
                className={`ex__card ${
                  isOpen ? "is-open" : ""
                }`}
                style={{
                  "--delay": `${0.1 + index * 0.12}s`,
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={card.title}
                onClick={() => setActive(index)}
                onKeyDown={(event) =>
                  handleKeyDown(event, index)
                }
              >
                <LazyImage
                  loading="lazy"
                  decoding="async"
                  className="ex__dna"
                  src={dna}
                  alt=""
                  aria-hidden="true"
                />

                {card.img && (
                  <div
                    className="ex__photo"
                    aria-hidden="true"
                  >
                    <picture>
                      <source
                        media="(min-width: 1025px)"
                        srcSet={
                          card.imgDesktop || card.img
                        }
                      />

                      <LazyImage
                        loading="lazy"
                        decoding="async"
                        className="ex__bg"
                        src={card.img}
                        alt=""
                      />
                    </picture>

                    <span className="ex__shade" />
                  </div>
                )}

                <h3
                  className={`ex__t-closed ${
                    card.img ? "" : "is-dark"
                  }`}
                  aria-hidden={isOpen}
                >
                  {card.title}
                </h3>

                <div
                  className="ex__expand"
                  aria-hidden={!isOpen}
                >
                  <div className="ex__clip">
                    <div className="ex__body">
                      <h3 className="ex__b-title">
                        {card.title}
                      </h3>

                      <p className="ex__b-text">
                        {card.text}
                      </p>
                    </div>
                  </div>
                </div>

                <span
                  className="ex__notch"
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
