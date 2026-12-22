import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { industries } from "../../data/content";
import "./IndustrySection.css";

export default function IndustrySection() {
  const { title, text, items } = industries;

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
      className={`in ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <span className="in__shape">
        <LazyImage
          loading="lazy"
          decoding="async"
          src="/images/shape/shape-5.webp"
          alt=""
          aria-hidden="true"
        />
      </span>

      <div className="container">
        <div className="in__head">
          <h2 className="in__title">{title}</h2>
          <p className="in__text">{text}</p>
        </div>

        <ul className="in__grid">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="in__item"
              style={{
                transitionDelay: `${0.1 + index * 0.08}s`,
              }}
            >
              <a
                className="in__card"
                href={item.href}
              >
                <LazyImage
                  className="in__img"
                  src={item.img}
                  alt=""
                />

                <h3 className="in__name">
                  {item.title}
                </h3>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
