import { useEffect, useRef, useState } from "react";
import { pioneering } from "../../data/content";
import "./PioneeringSection.css";

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {dir === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
);

export default function PioneeringSection() {
  const { title, text, slides } = pioneering;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  const next = () => setActive((a) => (a + 1) % slides.length);
  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);

  /* autoplay (hover par ruk jata hai) */
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [active, paused]); // eslint-disable-line

  /* screen me aane par reveal */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  /* scroll par shape ke liye --py */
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
    <section className={`pt ${inView ? "is-in" : ""}`} ref={ref}>
      <span className="pt__shape">
        <img src="/images/shape/shape-4.webp" alt="" aria-hidden="true" />
      </span>

      <div className="container">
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
            {slides.map((s, i) => (
              <div key={s.id} className={`pt__slide ${i === active ? "is-active" : ""}`}>
                <img className="pt__img" src={s.img} alt={s.title} />
                <div className="pt__content">
                  <h3 className="pt__slide-title">{s.title}</h3>
                  <p className="pt__caption">{s.caption}</p>
                </div>
              </div>
            ))}
          </div>
          {/* notch slider ke bahar hai, taaki edge par line na aaye */}
          <span className="pt__notch" />
        </div>

        <div className="pt__controls">
          <button className="pt__arrow" onClick={prev} aria-label="Previous slide"><Arrow dir="left" /></button>
          <div className="pt__dots">
            {slides.map((s, i) => (
              <button key={s.id} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
          <button className="pt__arrow" onClick={next} aria-label="Next slide"><Arrow dir="right" /></button>
        </div>
      </div>
    </section>
  );
}