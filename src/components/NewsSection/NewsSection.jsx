import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { news } from "../../data/content";
import "./NewsSection.css";

const Arrow = ({ dir }) => (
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

function useVisible() {
  const getVisible = () => {
    if (window.innerWidth > 1024) return 3;
    if (window.innerWidth > 640) return 2;
    return 1;
  };

  const [visible, setVisible] = useState(getVisible);

  useEffect(() => {
    const handleResize = () => {
      setVisible(getVisible());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return visible;
}

export default function NewsSection() {
  const { title, text, items } = news;

  const visible = useVisible();
  const ref = useRef(null);
  const startX = useRef(null);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);

  const go = (direction) => {
    setIndex(
      Math.min(max, Math.max(0, current + direction))
    );
  };

  useEffect(() => {
    if (paused || max === 0) return;

    const timer = setInterval(() => {
      setIndex(current >= max ? 0 : current + 1);
    }, 4000);

    return () => clearInterval(timer);
  }, [paused, max, current]);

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

  const handleTouchStart = (event) => {
    startX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (startX.current === null) return;

    const distance =
      event.changedTouches[0].clientX - startX.current;

    if (Math.abs(distance) > 40) {
      go(distance < 0 ? 1 : -1);
    }

    startX.current = null;
  };

  return (
    <section
      className={`nw ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <span className="nw__shape">
        <LazyImage
          loading="lazy"
          decoding="async"
          src="/images/shape/shape-4.png"
          alt=""
          aria-hidden="true"
        />
      </span>

      <div
        className="container"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="nw__head">
          <h2 className="nw__title">{title}</h2>
          <p className="nw__text">{text}</p>
        </div>

        <div
          className="nw__viewport"
          style={{
            "--i": current,
            "--n": visible,
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <ul className="nw__track">
            {items.map((item) => (
              <li key={item.id} className="nw__item">
                <a
                  className="nw__card"
                  href={item.href}
                >
                  <div className="nw__media">
                    <LazyImage
                      className="nw__img"
                      src={item.img}
                      alt=""
                    />
                  </div>

                  <div className="nw__body">
                    <span className="nw__tag">
                      {item.tag}
                    </span>

                    <h3 className="nw__name">
                      {item.title}
                    </h3>

                    <p className="nw__meta">
                      {item.date}
                      <i className="nw__dot" />
                      {item.read}
                    </p>
                  </div>

                  <span className="nw__notch" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nw__controls">
          <button
            className="nw__arrow"
            onClick={() => go(-1)}
            disabled={current === 0}
            aria-label="Previous"
          >
            <Arrow dir="left" />
          </button>

          <span className="nw__pager">
            {current + 1}/{max + 1}
          </span>

          <button
            className="nw__arrow"
            onClick={() => go(1)}
            disabled={current === max}
            aria-label="Next"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
