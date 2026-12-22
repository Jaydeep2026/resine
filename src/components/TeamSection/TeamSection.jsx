import LazyImage from "../LazyImage/LazyImage";

import { useLayoutEffect, useRef, useState } from "react";
import "./TeamSection.css";

export default function TeamSection({ data }) {
  const { title, text, tabs } = data;

  const tabRefs = useRef({});

  const [activeId, setActiveId] = useState(tabs[0].id);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const tab = tabs.find(
    (item) => item.id === activeId
  );

  useLayoutEffect(() => {
    let cancelled = false;

    const updateIndicator = () => {
      if (cancelled) return;

      const button = tabRefs.current[activeId];

      if (button) {
        setIndicator({
          left: button.offsetLeft,
          width: button.offsetWidth,
        });
      }
    };

    updateIndicator();

    window.addEventListener(
      "resize",
      updateIndicator
    );

    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator);
    }

    return () => {
      cancelled = true;

      window.removeEventListener(
        "resize",
        updateIndicator
      );
    };
  }, [activeId]);

  return (
    <section className="tm">
      <div className="container">
        <header
          className="tm__head"
          data-reveal="up"
        >
          <h2 className="tm__title">{title}</h2>
          <p className="tm__text">{text}</p>
        </header>

        <div
          className="tm__toggle"
          role="tablist"
          data-reveal="up"
          data-delay="0.1"
        >
          <span
            className="tm__indicator"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
            }}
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
              className={`tm__tab ${
                item.id === activeId
                  ? "is-active"
                  : ""
              }`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul
          className="tm__grid"
          key={tab.id}
        >
          {tab.people.map((person, index) => (
            <li
              className="tm__card"
              key={person.name}
              style={{ "--i": index }}
            >
              <div className="tm__photo">
                <LazyImage
                  src={person.image}
                  alt={person.name}
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";
                  }}
                />
              </div>

              <div className="tm__info">
                <h3 className="tm__name">
                  {person.name}
                </h3>

                <p className="tm__role">
                  {person.role}
                </p>

                <span
                  className="tm__notch"
                  aria-hidden="true"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
