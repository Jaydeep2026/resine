import { useEffect, useRef, useState } from "react";
import { industries } from "../../data/content";
import "./IndustrySection.css";

export default function IndustrySection() {
  const { title, text, items } = industries;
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
    <section className={`in ${inView ? "is-in" : ""}`} ref={ref}>
      <span className="in__shape">
        <img src="/images/shape/shape-5.webp" alt="" aria-hidden="true" />
      </span>
      
      <div className="container">
        <div className="in__head">
          <h2 className="in__title">{title}</h2>
          <p className="in__text">{text}</p>
        </div>

        <ul className="in__grid">
          {items.map((it, i) => (
            <li key={it.id} className="in__item" style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
              <a className="in__card" href={it.href}>
                <img className="in__img" src={it.img} alt="" loading="lazy" />
                <h3 className="in__name">{it.title}</h3>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}