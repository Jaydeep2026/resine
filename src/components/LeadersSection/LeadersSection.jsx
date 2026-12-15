import { useEffect, useRef, useState } from "react";
import { leaders } from "../../data/content";
import "./LeadersSection.css";

export default function LeadersSection({ data = leaders }) {
  const { title, text, features } = data;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  /* screen me aane par reveal animation */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  /* scroll par shape ke liye --py (-1 se 1) set karta hai */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
      el.style.setProperty("--py", Math.max(-1, Math.min(1, p)).toFixed(3));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`ld ${inView ? "is-in" : ""}`} ref={ref}>
      <div className="container ld__grid">
        <span className="ld__shape">
          <img src="/images/shape/shape-3.webp" alt="" aria-hidden="true" />
        </span>

        <div className="ld__intro">
          <h2 className="ld__title">{title}</h2>
          <p className="ld__text">{text}</p>
        </div>

        <ul className="ld__features">
          {features.map((f, i) => (
            <li key={f.title} className="ld__item" style={{ transitionDelay: `${0.2 + i * 0.12}s` }}>
              <img className="ld__icon" src={f.icon} alt="" />
              <h3 className="ld__item-title">{f.title}</h3>
              <p className="ld__item-text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}