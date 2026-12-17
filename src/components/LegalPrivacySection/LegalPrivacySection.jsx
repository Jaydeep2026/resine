
import React from "react";
import "./LegalPrivacySection.css";

const LegalIcon = ({ type }) => {
  const icons = {
    disclaimer: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
        <path d="M14 3v6h6" />
        <path d="M12 11v4" stroke="#e0001b" />
        <circle
          cx="12"
          cy="18"
          r=".8"
          fill="#e0001b"
          stroke="none"
        />
      </>
    ),
    liability: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="M12 8v5" stroke="#e0001b" />
        <circle
          cx="12"
          cy="16"
          r=".8"
          fill="#e0001b"
          stroke="none"
        />
      </>
    ),
    copyright: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path
          d="M15.5 9a4.5 4.5 0 1 0 0 6"
          stroke="#e0001b"
        />
      </>
    ),
    jurisdiction: (
      <>
        <path d="M12 3v18M5 21h14M3 7h18" />
        <path d="m6 7-4 8h8L6 7Z" />
        <path d="m18 7-4 8h8l-4-8Z" />
        <path d="M9 3h6" stroke="#e0001b" />
      </>
    ),
    cookies: (
      <>
        <path d="M21 12a4 4 0 0 1-4-4 4 4 0 0 1-5-5 9 9 0 1 0 9 9Z" />
        <circle cx="8" cy="8" r="1" stroke="#e0001b" />
        <circle cx="8" cy="15" r="1" />
        <circle cx="14" cy="16" r="1" stroke="#e0001b" />
        <circle cx="13" cy="11" r=".7" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[type]}
    </svg>
  );
};

export default function LegalPrivacySection({ data }) {
  return (
    <section className="lp">
      <div className="container lp__inner">
        <div className="lp__sections">
          {data.map((section) => (
            <section
              className="lp__card"
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <div className="lp__card-head">
                <div className="lp__icon">
                  <LegalIcon type={section.icon} />
                </div>

                <h2
                  className="lp__card-title"
                  id={`${section.id}-title`}
                >
                  {section.title}
                </h2>
              </div>

              <div className="lp__content">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.points?.length > 0 && (
                  <ul className="lp__list">
                    {section.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
