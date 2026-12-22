import LazyImage from "../LazyImage/LazyImage";

import { useEffect, useRef, useState } from "react";
import "./NewsList.css";

const SORTS = [
  { id: "new", label: "Newest first" },
  { id: "old", label: "Oldest first" },
];

function Dropdown({
  label,
  options,
  value,
  onChange,
  align = "left",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onDown = (e) => {
      if (
        ref.current &&
        !ref.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className={`nws__dd ${open ? "is-open" : ""}`}
      ref={ref}
    >
      <button
        type="button"
        className="nws__dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{label}</span>

        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
        >
          <path
            d="M6 9l6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        className={`nws__dd-menu nws__dd-menu--${align}`}
        role="listbox"
      >
        {options.map((opt) => (
          <li
            key={opt.id}
            role="option"
            aria-selected={opt.id === value}
          >
            <button
              type="button"
              className={
                opt.id === value ? "is-selected" : ""
              }
              onClick={() => {
                onChange(opt.id);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NewsList({ data }) {
  const { categories, items } = data;

  const [cat, setCat] = useState("All Categories");
  const [sort, setSort] = useState(null);

  const shown = items
    .filter(
      (item) =>
        cat === "All Categories" || item.tag === cat
    )
    .sort((a, b) => {
      if (sort === "new") {
        return b.iso.localeCompare(a.iso);
      }

      if (sort === "old") {
        return a.iso.localeCompare(b.iso);
      }

      return 0;
    });

  const catOptions = categories.map((category) => ({
    id: category,
    label: category,
  }));

  const sortLabel =
    SORTS.find((item) => item.id === sort)?.label ||
    "Sort";

  return (
    <section className="nws">
      <div className="container">
        <div
          className="nws__bar"
          data-reveal="up"
        >
          <p className="nws__count">
            {cat === "All Categories"
              ? "Showing all results"
              : `Showing ${shown.length} result${
                  shown.length === 1 ? "" : "s"
                }`}
          </p>

          <div className="nws__filters">
            <Dropdown
              label={cat}
              options={catOptions}
              value={cat}
              onChange={setCat}
            />

            <Dropdown
              label={sortLabel}
              options={SORTS}
              value={sort}
              onChange={setSort}
              align="right"
            />
          </div>
        </div>

        <ul className="nws__grid">
          {shown.map((item) => (
            <li
              key={item.id}
              className="nws__item"
            >
              <a
                className="nws__card"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="nws__media">
                  <LazyImage
                    src={item.image}
                    alt=""
                  />
                </span>

                <div className="nws__body">
                  <span className="nws__tag">
                    {item.tag}
                  </span>

                  <h3 className="nws__title">
                    {item.title}
                  </h3>

                  <span className="nws__meta">
                    <span>{item.date}</span>
                    <i aria-hidden="true" />
                    <span>{item.read}</span>
                  </span>
                </div>

                <span
                  className="nws__notch"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
