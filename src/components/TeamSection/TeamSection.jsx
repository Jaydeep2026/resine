import { useLayoutEffect, useRef, useState } from "react";
import "./TeamSection.css";

export default function TeamSection({ data }) {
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
    <section className="tm">
      <div className="container">
        <header className="tm__head" data-reveal="up">
          <h2 className="tm__title">{title}</h2>
          <p className="tm__text">{text}</p>
        </header>

        <div className="tm__toggle" role="tablist" data-reveal="up" data-delay="0.1">
          <span
            className="tm__indicator"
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
              className={`tm__tab ${item.id === activeId ? "is-active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul className="tm__grid" key={tab.id}>
          {tab.people.map((person, index) => (
            <li className="tm__card" key={person.name} style={{ "--i": index }}>
              <div className="tm__photo">
                <img
                  src={person.image}
                  alt={person.name}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
              <div className="tm__info">
                <h3 className="tm__name">{person.name}</h3>
                <p className="tm__role">{person.role}</p>
                <span className="tm__notch" aria-hidden="true" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}