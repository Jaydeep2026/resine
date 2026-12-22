import LazyImage from "../LazyImage/LazyImage";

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
  const closeTimer = useRef(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] =
    useState(false);

  const companyActive = menu.company.links.some(
    (link) => link.to === pathname
  );

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setCompanyOpen(true);
  };

  const closeMenu = () => {
    clearTimeout(closeTimer.current);

    closeTimer.current = setTimeout(() => {
      setCompanyOpen(false);
    }, 120);
  };

  useEffect(() => {
    clearTimeout(closeTimer.current);

    setMobileOpen(false);
    setCompanyOpen(false);
    setMobileCompanyOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const lenis = getLenis();
    const previousOverflow =
      document.documentElement.style.overflow;

    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow =
        previousOverflow;

      lenis?.start();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileOpen(false);
        setMobileCompanyOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="hd">
      <div className="container hd__bar">
        <button
          type="button"
          className={`hd__burger ${
            mobileOpen ? "is-open" : ""
          }`}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link to="/" className="hd__logo">
          <LazyImage loading="eager"
            src={logo}
            alt="Resins & Plastics Ltd."
          />
        </Link>

        <nav className="hd__nav">
          <div
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
          >
            <button
              type="button"
              className={`hd__link ${
                companyActive ? "hd__link--active" : ""
              }`}
              aria-expanded={companyOpen}
            >
              Our Company
              <Chevron open={companyOpen} />
            </button>

            <MegaMenu
              open={companyOpen}
              data={menu.company}
            />
          </div>

          {menu.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="hd__link"
            >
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

      <div
        className={`hd__mobile ${
          mobileOpen ? "is-open" : ""
        }`}
        data-lenis-prevent
      >
        <div className="hd__m-items">
          <div className="hd__m-item">
            <button
              type="button"
              className={`hd__m-link ${
                mobileCompanyOpen || companyActive
                  ? "is-active"
                  : ""
              }`}
              aria-expanded={mobileCompanyOpen}
              onClick={() =>
                setMobileCompanyOpen((prev) => !prev)
              }
            >
              Our Company
              <Chevron open={mobileCompanyOpen} />
            </button>

            <div
              className={`hd__m-sub ${
                mobileCompanyOpen ? "is-open" : ""
              }`}
            >
              <ul>
                {menu.company.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {menu.nav.map((item) => (
            <div
              className="hd__m-item"
              key={item.to}
            >
              <NavLink
                to={item.to}
                className="hd__m-link"
              >
                {item.label}
              </NavLink>
            </div>
          ))}
        </div>

        <Link
          to="/contact"
          className="hd__cta hd__cta--m"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
