
import { useLayoutEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView";
import "./ReachSection.css";

const PIN_PATH =
  "M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 32 12 32s12-11.6 12-20.3C24 5.2 18.6 0 12 0z";

function Pin({ pin, order }) {
  return (
    <span
      className={`rc__pin rc__pin--${pin.type}`}
      style={{
        left: `${pin.x}%`,
        top: `${pin.y}%`,
        "--order": order,
      }}
      tabIndex={0}
      aria-label={pin.label}
    >
      <svg
        viewBox="0 0 24 32"
        aria-hidden="true"
      >
        <path d={PIN_PATH} />
        <circle cx="12" cy="11.5" r="4.4" />
      </svg>

      <span className="rc__tip">
        {pin.label}
      </span>
    </span>
  );
}

export default function ReachSection({ data }) {
  const { title, text, tabs } = data;

  const [ref, inView] = useInView();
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
    <section
      className={`rc ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container">
        <header
          className="rc__head"
          data-reveal="up"
        >
          <h2 className="rc__title">{title}</h2>
          <p className="rc__text">{text}</p>
        </header>

        <div
          className="rc__toggle"
          role="tablist"
          data-reveal="up"
          data-delay="0.1"
        >
          <span
            className="rc__indicator"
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
              className={`rc__tab ${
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
          className="rc__legend"
          key={`legend-${tab.id}`}
        >
          {tab.legend.map((entry) => (
            <li
              className="rc__chip"
              key={entry.label}
            >
              <i
                className={`rc__dot rc__dot--${entry.type}`}
              />

              {entry.label}
            </li>
          ))}
        </ul>

        <div
          className="rc__body"
          data-reveal="up"
          data-delay="0.2"
        >
          <div
            className="rc__stage"
            key={tab.id}
          >
            <div
              className={`rc__map rc__map--${tab.id}`}
            >
              <img
                loading="lazy"
                decoding="async"
                src={tab.map}
                alt={`${tab.label} distribution map`}
              />

              {tab.pins.map((pin, index) => (
                <Pin
                  key={pin.id}
                  pin={pin}
                  order={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
