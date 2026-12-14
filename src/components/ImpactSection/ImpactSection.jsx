import { useEffect, useLayoutEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView";
import "./ImpactSection.css";

/* "₹133.6L" -> prefix "₹", number 133.6, suffix "L". Number na ho ("LCA") to as-it-is */
function parseStat(value) {
  const match = String(value).match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, num, suffix] = match;
  const [whole, decimals = ""] = num.split(".");
  return {
    prefix,
    suffix,
    target: parseFloat(num),
    decimals: decimals.length,
    width: whole.startsWith("0") ? whole.length : 0, // "03+" me leading zero bacha kar rakho
  };
}

/* 0 se target tak count-up */
function CountUp({ value, run }) {
  const parsed = parseStat(value);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!parsed || !run) return undefined;
    const duration = 1800;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setN(parsed.target * (1 - Math.pow(1 - p, 3))); // ease-out
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, value]);

  if (!parsed) return value;

  const shown = n.toFixed(parsed.decimals);
  const text = parsed.width ? shown.padStart(parsed.width, "0") : shown;
  return (
    <>
      {parsed.prefix}
      {text}
      {parsed.suffix}
    </>
  );
}

function StatsList({ stats }) {
  const [ref, inView] = useInView(0.3);

  return (
    <ul className="im__stats" ref={ref}>
      {stats.map((stat, index) => (
        <li className="im__stat" key={stat.label} style={{ "--i": index }}>
          <strong className="im__num">
            <CountUp value={stat.value} run={inView} />
          </strong>
          <span className="im__label">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ImpactSection({ data }) {
  const { title, text, tabs } = data;
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const tabRefs = useRef({});

  const tab = tabs.find((item) => item.id === activeId);

  /* sliding red pill ki position */
  useLayoutEffect(() => {
    const update = () => {
      const button = tabRefs.current[activeId];
      if (button) setIndicator({ left: button.offsetLeft, width: button.offsetWidth });
    };
    update();
    window.addEventListener("resize", update);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    return () => window.removeEventListener("resize", update);
  }, [activeId]);

  return (
    <section className="im">
      <div className="container">
        <header className="im__head" data-reveal="up">
          <h2 className="im__title">{title}</h2>
          <p className="im__text">{text}</p>
        </header>

        <div className="im__toggle" role="tablist" data-reveal="up" data-delay="0.1">
          <span
            className="im__indicator"
            style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
          />
          {tabs.map((item) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              className={`im__tab ${item.id === activeId ? "is-active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="im__media" data-reveal="up" data-delay="0.15">
          <img key={tab.id} className="im__img" src={tab.image} alt={`${tab.label} initiatives`} />
          <span className="im__notch" aria-hidden="true" />
        </div>

        <StatsList key={tab.id} stats={tab.stats} />
      </div>
    </section>
  );
}