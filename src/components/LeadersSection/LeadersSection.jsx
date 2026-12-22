import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { leaders } from "../../data/content";
import "./LeadersSection.css";

export default function LeadersSection({ data = leaders }) {
  const { title, text, features } = data;

  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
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
      className={`ld ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container ld__grid">
        <span className="ld__shape" aria-hidden="true">
          <LazyImage
            loading="lazy"
            decoding="async"
            src="/images/shape/shape-3.webp"
            alt=""
          />
        </span>

        <div className="ld__intro">
          <h2 className="ld__title">{title}</h2>
          <p className="ld__text">{text}</p>
        </div>

        <ul className="ld__features">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="ld__item"
              style={{
                "--delay": `${0.2 + index * 0.12}s`,
              }}
            >
              <LazyImage
                loading="lazy"
                decoding="async"
                className="ld__icon"
                src={feature.icon}
                alt=""
                aria-hidden="true"
              />

              <h3 className="ld__item-title">
                {feature.title}
              </h3>

              <p className="ld__item-text">
                {feature.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
