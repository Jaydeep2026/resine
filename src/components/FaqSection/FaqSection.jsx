import { useState } from "react";
import { faq } from "../../data/content";
import "./FaqSection.css";

function FaqIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path className="fq__icon-line" d="M12 5v14" />
    </svg>
  );
}

function FaqAnswer({ answer }) {
  const parts = answer.split(
    /(\+91 22 61987000|info@resplast\.com)/g
  );

  return (
    <p>
      {parts.map((part, index) => {
        if (part === "+91 22 61987000") {
          return (
            <a key={index} href="tel:+912261987000">
              {part}
            </a>
          );
        }

        if (part === "info@resplast.com") {
          return (
            <a key={index} href="mailto:info@resplast.com">
              {part}
            </a>
          );
        }

        return part;
      })}
    </p>
  );
}

export default function FaqSection() {
  const { title, items } = faq;
  const [active, setActive] = useState(null);

  const middle = Math.ceil(items.length / 2);

  const columns = [
    items.slice(0, middle),
    items.slice(middle),
  ];

  const handleToggle = (id) => {
    setActive((current) => (current === id ? null : id));
  };

  return (
    <section
      className="fq"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="container fq__inner">
        <div className="fq__head" data-reveal>
          <h2 className="fq__title" id="faq-title">
            {title}
          </h2>
        </div>

        <div className="fq__grid" data-reveal>
          {columns.map((column, columnIndex) => (
            <div className="fq__column" key={columnIndex}>
              {column.map((item) => {
                const isOpen = active === item.id;
                const questionId = `${item.id}-question`;
                const answerId = `${item.id}-answer`;

                return (
                  <article
                    key={item.id}
                    className={`fq__item ${
                      isOpen ? "is-open" : ""
                    }`}
                  >
                    <h3 className="fq__question">
                      <button
                        type="button"
                        className="fq__trigger"
                        id={questionId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => handleToggle(item.id)}
                      >
                        <span className="fq__label">
                          {item.question}
                        </span>

                        <span className="fq__icon">
                          <FaqIcon />
                        </span>
                      </button>
                    </h3>

                    <div
                      className="fq__panel"
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="fq__panel-inner">
                        <div className="fq__answer">
                          <FaqAnswer answer={item.answer} />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}