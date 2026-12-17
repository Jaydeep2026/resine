
import { useEffect, useState } from "react";
import useInView from "../../hooks/useInView";
import "./StatsStrip.css";

function Counter({ value, suffix, run }) {
  const target = parseInt(value, 10) || 0;
  const width = String(value).length;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!run) return;

    const duration = 2000;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [run, target]);

  return (
    <>
      {String(count).padStart(width, "0")}
      {suffix}
    </>
  );
}

export default function StatsStrip({ items }) {
  const [ref, inView] = useInView(0.3);

  return (
    <section
      className={`ss ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container">
        <ul className="ss__list">
          {items.map((item) => (
            <li
              key={item.label}
              className="ss__item"
            >
              <strong className="ss__num">
                <Counter
                  value={item.value}
                  suffix={item.suffix}
                  run={inView}
                />
              </strong>

              <span className="ss__label">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
