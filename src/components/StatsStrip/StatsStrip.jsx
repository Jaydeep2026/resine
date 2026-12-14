import { useEffect, useState } from "react";
import useInView from "../../hooks/useInView";
import "./StatsStrip.css";

/* 0 se target tak count-up ("03" jaise leading zero bhi bacha kar rakhta hai) */
function Counter({ value, suffix, run }) {
  const target = parseInt(value, 10) || 0;
  const width = String(value).length;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return undefined;
    const duration = 2000;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);

  return <>{String(n).padStart(width, "0")}{suffix}</>;
}

export default function StatsStrip({ items }) {
  const [ref, inView] = useInView(0.3);

  return (
    <section className={`ss ${inView ? "is-in" : ""}`} ref={ref}>
      <div className="container">
        <ul className="ss__list">
          {items.map((item) => (
            <li key={item.label} className="ss__item">
              <strong className="ss__num">
                <Counter value={item.value} suffix={item.suffix} run={inView} />
              </strong>
              <span className="ss__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
