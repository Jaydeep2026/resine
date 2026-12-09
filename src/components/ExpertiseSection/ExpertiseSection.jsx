import { useEffect, useRef, useState } from "react";
import { expertise } from "../../data/content";
import "./ExpertiseSection.css";

export default function ExpertiseSection() {
  const { title, text, dna, cards } = expertise;
  const [active, setActive] = useState(0); // kaun sa card open hai
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  /* section screen me aane par reveal animation */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  /* desktop: columns animate hote hain, mobile: rows animate hote hain */
  const cols = cards.map((_, i) => (i === active ? "4.16fr" : "1fr")).join(" ");
  const rows = cards.map((c, i) => (i === active ? c.openH : "7.8rem")).join(" ");

  return (
    <section className={`ex ${inView ? "is-in" : ""}`} ref={ref}>
      <div className="container">
        <div className="ex__head">
          <h2 className="ex__title">{title}</h2>
          <p className="ex__text">{text}</p>
        </div>

        <div className="ex__grid" style={{ "--cols": cols, "--rows": rows }}>
          {cards.map((c, i) => (
                <div
                    key={c.id}
                    className={`ex__card ${i === active ? "is-open" : ""}`}
                    style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
                    role="button"
                    tabIndex={0}
                    aria-expanded={i === active}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); } }}
                >
                    {/* open design: sab cards me same (blue bg + DNA) */}
                    <img className="ex__dna" src={dna} alt="" />

                    {/* band hone par photo, open hone par fade out */}
                    {c.img && (
                    <div className="ex__photo">
                        <picture>
                        <source media="(min-width: 1025px)" srcSet={c.imgDesktop || c.img} />
                        <img className="ex__bg" src={c.img} alt="" />
                        </picture>
                        <span className="ex__shade" />
                    </div>
                    )}

                    <h3 className={`ex__t-closed ${c.img ? "" : "is-dark"}`}>{c.title}</h3>

                    <div className="ex__body">
                    <h3 className="ex__b-title">{c.title}</h3>
                    <p className="ex__b-text">{c.text}</p>
                    </div>

                    <span className="ex__notch" />
                </div>
                ))}
        </div>
      </div>
    </section>
  );
}