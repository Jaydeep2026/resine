import { useEffect, useRef, useState } from "react";
import { about } from "../../data/content";
import "./AboutSection.css";

/* Element screen me aate hi true ho jata hai (ek hi baar) */
function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* 0 se target tak count-up */
function Counter({ to, suffix, run }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const dur = 2000, t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); // easeOutCubic
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}{suffix}</>;
}

export default function AboutSection() {
  const [ref, inView] = useInView();

  /* Scroll par shapes ke liye --py (-1 se 1) set karta hai */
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
  }, [ref]);

  return (
    <section className="ab" ref={ref}>
      <span className="ab__shape ab__shape--right"><img src="/images/shape/shape-1.png" alt="" aria-hidden /></span>
      <span className="ab__shape ab__shape--left"><img src="/images/shape/shape-2.png" alt="" aria-hidden /></span>

      <div className={`container ab__inner ${inView ? "is-in" : ""}`}>
        <h2 className="ab__title">{about.title}</h2>
        <p className="ab__text">{about.text}</p>

        <ul className="ab__stats">
          {about.stats.map((s, i) => (
            <li key={s.label} className="ab__stat" style={{ transitionDelay: `${0.35 + i * 0.15}s` }}>
              <strong className="ab__num"><Counter to={s.value} suffix={s.suffix} run={inView} /></strong>
              <span className="ab__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
