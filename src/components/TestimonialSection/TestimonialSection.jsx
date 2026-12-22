import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "../../data/content";
import "./TestimonialSection.css";

const Quote = () => (
  <svg
    className="tr__quote"
    viewBox="0 0 40 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M0 32V19.2C0 8.4 6 1.6 16 0l1.6 4.8C12 6.4 9.6 10 9.2 14H16v18H0zm22.4 0V19.2C22.4 8.4 28.4 1.6 38.4 0L40 4.8c-5.6 1.6-8 5.2-8.4 9.2h6.8v18H22.4z" />
  </svg>
);

export default function TestimonialSection() {
  const { title, text, items } = testimonials;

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

  return (
    <section
      className={`tr ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container">
        <div className="tr__head">
          <h2 className="tr__title">{title}</h2>
          <p className="tr__text">{text}</p>
        </div>

        <ul className="tr__grid">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="tr__card"
              style={{
                transitionDelay: `${0.1 + index * 0.15}s`,
              }}
            >
              <div className="tr__logo">
                <LazyImage
                  src={item.logo}
                  alt={item.name}
                />
              </div>

              <div className="tr__body">
                <Quote />

                <p className="tr__quote-text">
                  {item.quote}
                </p>
              </div>

              <h3 className="tr__name">
                {item.name}
              </h3>

              <span className="tr__notch" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
