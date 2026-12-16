import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import MegaMenu from "../MegaMenu/MegaMenu";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { getLenis } from "../../lib/lenis";
import { logo, menu } from "../../data/content";
import "./Header.css";

const Chevron = ({ open }) => (
  <svg
    className={`hd-chev ${open ? "is-open" : ""}`}
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const closeTimer = useRef();

  const companyActive = menu.company.links.some((link) => link.to === pathname);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setCompanyOpen(true);
  };

  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setCompanyOpen(false), 120);
  };

  useEffect(() => {
    setMobileOpen(false);
    setCompanyOpen(false);
    setMobileCompanyOpen(false);
  }, [pathname]);

  useEffect(() => {
  const lenis = getLenis();
  if (mobileOpen) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  return () => {
    document.documentElement.style.overflow = "";
  };
},  [mobileOpen]);

  return (
    <header className="hd">
      <div className="container hd__bar">
        <button
          className={`hd__burger ${mobileOpen ? "is-open" : ""}`}
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link to="/" className="hd__logo">
          <img src={logo} alt="Resins & Plastics Ltd." />
        </Link>

        <nav className="hd__nav">
          <div onMouseEnter={openMenu} onMouseLeave={closeMenu}>
            <button className={`hd__link ${companyActive ? "hd__link--active" : ""}`}>
              Our Company <Chevron open={companyOpen} />
            </button>
            <MegaMenu open={companyOpen} data={menu.company} />
          </div>
          {menu.nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="hd__link">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hd__lang">
          <LanguageSwitcher />
        </div>
        <Link to="/contact" className="hd__cta">
          Contact Us
        </Link>
      </div>

      <div className={`hd__mobile ${mobileOpen ? "is-open" : ""}`} data-lenis-prevent>
        <div className="hd__m-items">
          <div className="hd__m-item">
            <button
              className={`hd__m-link ${mobileCompanyOpen || companyActive ? "is-active" : ""}`}
              onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
            >
              Our Company <Chevron open={mobileCompanyOpen} />
            </button>
            <div className={`hd__m-sub ${mobileCompanyOpen ? "is-open" : ""}`}>
              <ul>
                {menu.company.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {menu.nav.map((item) => (
            <div className="hd__m-item" key={item.to}>
              <NavLink to={item.to} className="hd__m-link">
                {item.label}
              </NavLink>
            </div>
          ))}
        </div>
        <Link to="/contact" className="hd__cta hd__cta--m">
          Contact Us
        </Link>
      </div>
    </header>
  );
}