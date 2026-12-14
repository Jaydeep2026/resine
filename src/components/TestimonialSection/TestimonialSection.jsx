import { useEffect, useRef, useState } from "react";
import { testimonials } from "../../data/content";
import "./TestimonialSection.css";

const Quote = () => (
  <svg className="tr__quote" viewBox="0 0 40 32" fill="currentColor" aria-hidden="true">
    <path d="M0 32V19.2C0 8.4 6 1.6 16 0l1.6 4.8C12 6.4 9.6 10 9.2 14H16v18H0zm22.4 0V19.2C22.4 8.4 28.4 1.6 38.4 0L40 4.8c-5.6 1.6-8 5.2-8.4 9.2h6.8v18H22.4z" />
  </svg>
);

export default function TestimonialSection() {
  const { title, text, items } = testimonials;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  /* screen me aane par reveal */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className={`tr ${inView ? "is-in" : ""}`} ref={ref}>
      <div className="container">
        <div className="tr__head">
          <h2 className="tr__title">{title}</h2>
          <p className="tr__text">{text}</p>
        </div>

        <ul className="tr__grid">
          {items.map((it, i) => (
            <li key={it.id} className="tr__card" style={{ transitionDelay: `${0.1 + i * 0.15}s` }}>
              <div className="tr__logo">
                <img src={it.logo} alt={it.name} loading="lazy" />
              </div>

              <div className="tr__body">
                <Quote />
                <p className="tr__quote-text">{it.quote}</p>
              </div>

              <h3 className="tr__name">{it.name}</h3>
              <span className="tr__notch" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}