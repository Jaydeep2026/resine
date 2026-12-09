import { useState, useRef, useEffect } from "react";
import MegaMenu from "../MegaMenu/MegaMenu";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { logo, menu } from "../../data/content";
import "./Header.css";

const Chevron = ({ open }) => (
  <svg className={`hd-chev ${open ? "is-open" : ""}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mCompany, setMCompany] = useState(false);
  const closeTimer = useRef();

  const enter = () => { clearTimeout(closeTimer.current); setCompanyOpen(true); };
  const leave = () => { closeTimer.current = setTimeout(() => setCompanyOpen(false), 120); };

  useEffect(() => { document.body.style.overflow = mobileOpen ? "hidden" : ""; }, [mobileOpen]);

  return (
    <header className="hd">
      <div className="container hd__bar">
        <button className={`hd__burger ${mobileOpen ? "is-open" : ""}`} aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}>
          <span /><span /><span />
        </button>

        <a href="/" className="hd__logo"><img src={logo} alt="Resins & Plastics Ltd." /></a>

        <nav className="hd__nav">
          <div onMouseEnter={enter} onMouseLeave={leave}>
            <button className="hd__link">Our Company <Chevron open={companyOpen} /></button>
            <MegaMenu open={companyOpen} data={menu.company} />
          </div>
          {menu.nav.map((n) => <a key={n} href="#" className="hd__link">{n}</a>)}
        </nav>

        <div className="hd__lang"><LanguageSwitcher /></div>
        <a href="#" className="hd__cta">Contact Us</a>
      </div>

      <div className={`hd__mobile ${mobileOpen ? "is-open" : ""}`}>
        <div className="hd__m-items">
          <div className="hd__m-item">
            <button className={`hd__m-link ${mCompany ? "is-active" : ""}`} onClick={() => setMCompany(!mCompany)}>
              Our Company <Chevron open={mCompany} />
            </button>
            <div className={`hd__m-sub ${mCompany ? "is-open" : ""}`}>
              <ul>{menu.company.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          </div>
          {menu.nav.map((n) => <div className="hd__m-item" key={n}><a href="#" className="hd__m-link">{n}</a></div>)}
        </div>
        <a href="#" className="hd__cta hd__cta--m">Contact Us</a>
      </div>
    </header>
  );
}
