import LazyImage from "../LazyImage/LazyImage";

import { Link } from "react-router-dom";
import { logo, footer } from "../../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="container ft__top">
        <Link to="/" className="ft__logo">
          <LazyImage
            loading="lazy"
            decoding="async"
            src={logo}
            alt="Resins & Plastics Ltd."
          />
        </Link>

        <div className="ft__col">
          <h3 className="ft__head">Contact Us</h3>

          <a
            href={`tel:${footer.phone}`}
            className="ft__row"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>

            {footer.phone}
          </a>

          <a
            href={`mailto:${footer.email}`}
            className="ft__row"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="3"
              />
              <path d="m4 8 8 5 8-5" />
            </svg>

            {footer.email}
          </a>

          <a
            href={footer.linkedin}
            className="ft__in"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            in
          </a>
        </div>

        <div className="ft__col ft__col--about">
          {footer.about.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="ft__link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="ft__col">
          {footer.more.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="ft__link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="ft__bottom">
        <div className="container ft__bar">
          <Link to={footer.legal.to}>
            {footer.legal.label}
          </Link>

          <span>
            © 2026 Resins &amp; Plastics. All rights reserved
          </span>

          {/* <span className="ft__credit">
            <LazyImage
              loading="lazy"
              decoding="async"
              className="ft__credit-icon"
              src="/images/SR.svg"
              alt=""
              aria-hidden="true"
            />

            Designed by <b>ScreenRoot</b>
          </span> */}
        </div>
      </div>
    </footer>
  );
}
