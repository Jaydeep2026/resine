import { logo, footer } from "../../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="container ft__top">
        <a href="/" className="ft__logo"><img src={logo} alt="Resins & Plastics Ltd." /></a>

        <div className="ft__col">
          <a href="#" className="ft__head">Contact Us</a>
          <a href={`tel:${footer.phone}`} className="ft__row">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
            {footer.phone}
          </a>
          <a href={`mailto:${footer.email}`} className="ft__row">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 5 8-5" /></svg>
            {footer.email}
          </a>
          <a href="#" className="ft__in" aria-label="LinkedIn">in</a>
        </div>

        <div className="ft__col ft__col--about">{footer.about.map((l) => <a key={l} href="#" className="ft__link">{l}</a>)}</div>
        <div className="ft__col">{footer.more.map((l) => <a key={l} href="#" className="ft__link">{l}</a>)}</div>
      </div>

      <div className="ft__bottom">
        <div className="container ft__bar">
          <a href="#">Legal &amp; Privacy Policy</a>
          <span>© 2026 Resins &amp; Plastics. All rights reserved</span>
          <span className="ft__credit">
            <img className="ft__credit-icon" src="/images/SR.svg" alt="" aria-hidden="true" />
            Designed by <b>ScreenRoot</b>
          </span>
        </div>
      </div>
    </footer>
  );
}
