import { useState, useEffect } from "react";
import { spotlight } from "../../data/content";
import "./Spotlight.css";

export default function Spotlight() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % spotlight.length), 4000);
    return () => clearInterval(t);
  }, [active]);

  return (
    <aside className="sp">
      <div className="sp__box">
        <div className="sp__head">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="13" r="3.5" /><path d="M12 3v2.5M4.5 6.5l1.8 1.8M19.5 6.5l-1.8 1.8M2.5 13H5M19 13h2.5" /></svg>
          Spotlight
        </div>
        <div className="sp__body">
          <div className="sp__track" style={{ transform: `translateX(-${active * 100}%)` }}>
            {spotlight.map((s) => (
              <a href={s.href} key={s.id} className="sp__slide" target="_blank" rel="noreferrer">
                <span className="sp__tag">{s.tag}</span>
                <span className="sp__row">
                  <span className="sp__title">{s.title}</span>
                  <svg className="sp__arrow" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                </span>
              </a>
            ))}
          </div>
          <div className="sp__dots">
            {spotlight.map((s, i) => (
              <button key={s.id} aria-label={`Spotlight ${i + 1}`} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
