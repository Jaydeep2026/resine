import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { about } from "../../data/content";
import "./AboutSection.css";

function useInView(threshold = 0.3) {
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
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Counter({ to, suffix, run }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!run) return;

    const duration = 2000;
    const startTime = performance.now();
    let frameId;

    const animate = (time) => {
      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(Math.round(to * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [run, to]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function AboutSection() {
  const [ref, inView] = useInView();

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
  }, [ref]);

  return (
    <section className="ab" ref={ref}>
      <span
        className="ab__shape ab__shape--right"
        aria-hidden="true"
      >
        <LazyImage loading="lazy" decoding="async" src="/images/shape/shape-1.png" alt="" />
      </span>

      <span
        className="ab__shape ab__shape--left"
        aria-hidden="true"
      >
        <LazyImage loading="lazy" decoding="async" src="/images/shape/shape.png" alt="" />
      </span>

      <div
        className={`container ab__inner ${
          inView ? "is-in" : ""
        }`}
      >
        <div className="ab__content">
          <h2 className="ab__title">{about.title}</h2>
          <p className="ab__text">{about.text}</p>
        </div>

        <ul className="ab__stats">
          {about.stats.map((stat, index) => (
            <li
              key={stat.label}
              className="ab__stat"
              style={{
                transitionDelay: `${0.35 + index * 0.15}s`,
              }}
            >
              <strong className="ab__num">
                <Counter
                  to={stat.value}
                  suffix={stat.suffix}
                  run={inView}
                />
              </strong>

              <span className="ab__label">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
