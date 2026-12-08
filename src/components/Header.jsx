
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

/* Routes must match your App.js */
const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Gallery", path: "/gallery" },
  { label: "Blog", path: "/blog" },
  { label: "Clients", path: "/clients" },
  { label: "Contact", path: "/contact" },
];

const PHONE = "+919884849091";
const PHONE_LABEL = "+91 99622 16665";
const EMAIL = "admin@nushineelevators.com";

const ICONS = {
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  ],
  mail: ["M4 4h16v16H4z", "M4 6l8 6 8-6"],
};

const Icon = ({ name, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICONS[name].map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

export default function Header() {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  /* Scroll: header style + progress bar */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 30);
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  /* Scroll to top + close menu on route change */
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setMenuOpen(false);
  }, [location.pathname]);

  /* Lock body scroll while menu is open, close on Escape */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKey = (e) =>
      e.key === "Escape" && setMenuOpen(false);

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /* Close mobile menu when resizing to desktop */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1180) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`site-header ${
          scrolled ? "is-scrolled" : ""
        } ${menuOpen ? "menu-open" : ""}`}
      >
        {/* Top info bar */}
        <div className="topbar" aria-hidden={scrolled}>
          <div className="topbar-inner">
            <span className="topbar-tag">
              Elegance in Motion
            </span>

            <div className="topbar-links">
              <a
                href={`tel:${PHONE}`}
                tabIndex={scrolled ? -1 : 0}
              >
                <Icon name="phone" size={14} />
                {PHONE_LABEL}
              </a>

              <a
                href={`mailto:${EMAIL}`}
                tabIndex={scrolled ? -1 : 0}
              >
                <Icon name="mail" size={14} />
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="header-inner">

          {/* New rectangular logo */}
          <Link
            to="/"
            className="brand"
            aria-label="Nushine Elevators home"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/images/nushine-elevators-logo-01.png"
              alt="Nushine Elevators Pvt Ltd - Elegance in Motion"
              className="brand-logo"
            />
          </Link>

          {/* Desktop navigation */}
          <nav
            className="desktop-nav"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${
                  isActive(link.path) ? "active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="header-actions">
            <Link to="/enquiry" className="enquiry-btn">
              <span>Enquire Now </span>

              <span className="enq-icon">
                <Icon name="arrow" size={14} />
              </span>
            </Link>

            <button
              type="button"
              className={`menu-toggle ${
                menuOpen ? "open" : ""
              }`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <div
          className="scroll-progress"
          style={{
            transform: `scaleX(${progress})`,
          }}
        />
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${
          menuOpen ? "open" : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-glow" />

        <nav
          className="mobile-links"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className={`m-link ${
                isActive(link.path) ? "active" : ""
              }`}
              style={{ "--i": i }}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="m-index">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="m-label">
                {link.label}
              </span>

              <Icon name="arrow" size={18} />
            </Link>
          ))}
        </nav>

        <div className="mobile-footer">
          <Link
            to="/enquiry"
            className="enquiry-btn enquiry-btn--block"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>Enquire Now </span>

            <span className="enq-icon">
              <Icon name="arrow" size={14} />
            </span>
          </Link>

          <div className="mobile-contacts">
            <a
              href={`tel:${PHONE}`}
              tabIndex={menuOpen ? 0 : -1}
            >
              <Icon name="phone" size={16} />
              Call Us
            </a>

            <a
              href={`mailto:${EMAIL}`}
              tabIndex={menuOpen ? 0 : -1}
            >
              <Icon name="mail" size={16} />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
