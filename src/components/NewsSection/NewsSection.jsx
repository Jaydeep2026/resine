import { useEffect, useRef, useState } from "react";
import { news } from "../../data/content";
import "./NewsSection.css";

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {dir === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
);

/* kitne cards ek saath dikhte hain: desktop 3, tablet 2, mobile 1 */
function useVisible() {
  const get = () => (window.innerWidth >= 1025 ? 3 : window.innerWidth >= 641 ? 2 : 1);
  const [n, setN] = useState(get);
  useEffect(() => {
    const on = () => setN(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return n;
}

export default function NewsSection() {
  const { title, text, items } = news;
  const n = useVisible();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  const startX = useRef(null);

  const max = Math.max(0, items.length - n);
  const i = Math.min(idx, max);
  const go = (d) => setIdx(Math.min(max, Math.max(0, i + d)));

  /* autoplay: aakhri par pahunch kar wapas shuru (hover par ruk jata hai) */
  useEffect(() => {
    if (paused || max === 0) return;
    const t = setInterval(() => setIdx(i >= max ? 0 : i + 1), 4000);
    return () => clearInterval(t);
  }, [paused, max, i]);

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

  /* mobile swipe */
  const onTouchStart = (e) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (startX.current == null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };

  return (
    <section className={`nw ${inView ? "is-in" : ""}`} ref={ref}>
      <span className="nw__shape">
        <img src="/images/shape/shape-4.png" alt="" aria-hidden="true" />
      </span>

      <div className="container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="nw__head">
          <h2 className="nw__title">{title}</h2>
          <p className="nw__text">{text}</p>
        </div>

        <div className="nw__viewport" style={{ "--i": i, "--n": n }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <ul className="nw__track">
            {items.map((it) => (
              <li key={it.id} className="nw__item">
                <a className="nw__card" href={it.href}>
                  <div className="nw__media">
                    <img className="nw__img" src={it.img} alt="" loading="lazy" />
                  </div>
                  <div className="nw__body">
                    <span className="nw__tag">{it.tag}</span>
                    <h3 className="nw__name">{it.title}</h3>
                    <p className="nw__meta">
                      {it.date} <i className="nw__dot" /> {it.read}
                    </p>
                  </div>
                  <span className="nw__notch" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nw__controls">
          <button className="nw__arrow" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous"><Arrow dir="left" /></button>
          <span className="nw__pager">{i + 1}/{max + 1}</span>
          <button className="nw__arrow" onClick={() => go(1)} disabled={i === max} aria-label="Next"><Arrow dir="right" /></button>
        </div>
      </div>
    </section>
  );
}