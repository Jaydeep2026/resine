import LazyImage from "../LazyImage/LazyImage";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import ArrowIcon from "../Icons/ArrowIcon";
import "./Lightbox.css";

const isPdf = (src) => /\.pdf($|\?)/i.test(src);

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  const total = items.length;
  const item = open ? items[index] : null;
  const closeButton = useRef(null);
  const lastItem = useRef(null);

  useEffect(() => {
    if (item) lastItem.current = item;
  }, [item]);

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    closeButton.current?.focus();

    return () => {
      document.documentElement.style.overflow = "";
      if (previous && previous.focus) previous.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % total);
      if (event.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, index, total, onClose, onChange]);

  const shown = item || lastItem.current;

  const step = (event, direction) => {
    event.stopPropagation();
    onChange((index + direction + total) % total);
  };

  return createPortal(
    <div
      className={`lb ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={shown ? shown.title : "Certificate"}
      aria-hidden={!open}
      onClick={onClose}
      data-lenis-prevent
    >
      <button
        ref={closeButton}
        type="button"
        className="lb__close"
        onClick={onClose}
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {total > 1 && (
        <button
          type="button"
          className="lb__nav lb__nav--prev"
          onClick={(event) => step(event, -1)}
          aria-label="Previous certificate"
        >
          <ArrowIcon direction="left" size={20} />
        </button>
      )}

      <figure className="lb__panel" onClick={(event) => event.stopPropagation()}>
        {shown && (
          <div className="lb__media" key={shown.src}>
            {isPdf(shown.src) ? (
              <iframe className="lb__frame" src={shown.src} title={shown.title} />
            ) : (
              <LazyImage loading="eager" className="lb__img" src={shown.src} alt={shown.title} />
            )}
          </div>
        )}
        {shown && (
          <figcaption className="lb__caption">
            <strong>{shown.title}</strong>
            <span>{shown.caption}</span>
          </figcaption>
        )}
      </figure>

      {total > 1 && (
        <button
          type="button"
          className="lb__nav lb__nav--next"
          onClick={(event) => step(event, 1)}
          aria-label="Next certificate"
        >
          <ArrowIcon direction="right" size={20} />
        </button>
      )}
    </div>,
    document.body
  );
}