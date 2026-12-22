import LazyImage from "../LazyImage/LazyImage";

import { useState } from "react";
import "./LabSection.css";

export default function LabSection({ data }) {
  const { title, text, items } = data;

  const [active, setActive] = useState(0);

  return (
    <section className={`lab ${title || text ? "" : "lab--flush"}`}>
      <span
        className="lab__shape lab__shape--l"
        aria-hidden="true"
      >
        <LazyImage loading="lazy" decoding="async" src="/images/shape/shape-11.png" alt="" />
      </span>

      <span
        className="lab__shape lab__shape--r"
        aria-hidden="true"
      >
        <LazyImage loading="lazy" decoding="async" src="/images/shape/shape.png" alt="" />
      </span>

      <div className="container">
        {(title || text) && (
          <header
            className="lab__head"
            data-reveal="up"
          >
            <h2 className="lab__title">{title}</h2>
            <p className="lab__text">{text}</p>
          </header>
        )}

        <div
          className="lab__card"
          data-reveal="up"
          data-delay="0.1"
        >
          <div className="lab__media">
            {items.map((item, index) => (
              <LazyImage
                loading="lazy"
                decoding="async"
                key={item.id}
                src={item.image}
                alt={item.title}
                className={`lab__img ${
                  index === active
                    ? "is-active"
                    : index < active
                      ? "is-above"
                      : "is-below"
                }`}
              />
            ))}

            <span
              className="lab__notch"
              aria-hidden="true"
            />
          </div>

          <div className="lab__panel">
            {items.map((item, index) => {
              const open = index === active;

              return (
                <div
                  className={`lab__item ${open ? "is-open" : ""}`}
                  key={item.id}
                >
                  <button
                    type="button"
                    className="lab__trigger"
                    aria-expanded={open}
                    aria-controls={`lab-${item.id}`}
                    onClick={() => setActive(index)}
                  >
                    <span className="lab__name">
                      {item.title}
                    </span>

                    <span
                      className="lab__toggle"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className="lab__body"
                    id={`lab-${item.id}`}
                  >
                    {item.list ? (
                      <div className="lab__desc lab__desc--list">
                        <ul className="lab__list">
                          {item.list.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="lab__desc">
                        {item.text}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
