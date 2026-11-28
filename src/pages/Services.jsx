
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Services.css";

/* ================= DATA ================= */

const FEATURED = {
  tag: "Featured Achievement",
  title: "24-Hour Basic Lift Mechanical Work Completion",
  location: "Gandhimathi Constructions, Perungalathur",
  category: "Elevator Mechanical Installation",
  image: "images/services-3.jpg",
  desc: "Shine Elevators successfully completed the mechanical work for a basic elevator within 24 hours at Gandhimathi Constructions, Perungalathur. This milestone reflects our team's technical capabilities, efficient project coordination and commitment to timely execution.",
  highlights: [
    "Mechanical work completed within 24 hours",
    "Professional technical team coordination",
    "Efficient project execution",
    "Quality-focused installation approach",
    "Commitment to safety and precision",
  ],
};

const PROJECTS = [
  {
    id: 1,
    title: "Residential Elevator Projects",
    category: "Residential",
    location: "Apartments & Villas • Chennai & Trichy",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80&auto=format&fit=crop",
    short: "Comfortable and reliable elevator installations for independent homes, villas and residential buildings.",
    overview: "Safe, silent and elegant lifts designed for daily residential use with ARD backup, designer cabins and low-maintenance operation.",
    scope: ["Shaft study & structural design", "MRL / Hydraulic installation", "ARD + door sensor safety", "Load testing & handover"],
    features: ["Silent VVVF drive", "SS / Designer cabin", "Power-failure rescue", "98% on-time handover"],
    points: ["G+2 to G+5 compatibility", "Single-phase option", "AMC support with report"],
  },
  {
    id: 2,
    title: "Commercial Elevator Projects",
    category: "Commercial",
    location: "Offices & Business Spaces • Tamil Nadu",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop",
    short: "Efficient vertical transportation solutions for offices, commercial buildings and business establishments.",
    overview: "High-duty commercial lifts built for peak-hour traffic, group control and a premium building image.",
    scope: ["Traffic & load analysis", "High-speed installation", "Group control wiring", "Full-load testing"],
    features: ["8-13 persons capacity", "Designer ceiling + LED", "Fireman operation", "Energy-saving drive"],
    points: ["Fast floor-to-floor time", "Heavy door-duty cycle", "Service SLA support"],
  },
  {
    id: 3,
    title: "Hospital & Healthcare Projects",
    category: "Healthcare",
    location: "Hospitals • Chennai, Trichy, Madurai",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80&auto=format&fit=crop",
    short: "Specialized elevator solutions for hospitals including stretcher and patient transportation requirements.",
    overview: "Jerk-free stretcher and bed lifts with precise leveling, stainless hygienic cabins and 24x7 reliability for critical care.",
    scope: ["Stretcher-size shaft design", "VVVF precision leveling", "Hospital call logic", "Safety & hygiene audit"],
    features: ["6 ft+ stretcher cabin", "+/- 5mm leveling", "ARD + auto-door", "Anti-bacterial SS"],
    points: ["Hospital-trusted execution", "Priority breakdown support", "AMC with service record"],
  },
  {
    id: 4,
    title: "Industrial Elevator Projects",
    category: "Industrial",
    location: "Factories & Plants • Industrial Estates",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
    short: "Durable elevator systems designed to support industrial operations, goods movement and material transportation.",
    overview: "Heavy-duty goods and industrial lifts with reinforced structure, high load capacity and rugged doors for continuous duty.",
    scope: ["Load calculation", "Heavy platform erection", "Safety gate integration", "Overload calibration"],
    features: ["1 to 5 Ton capacity", "MS / collapsible doors", "Overload protection", "Pit optimization"],
    points: ["Forklift compatible", "Single / 3-phase", "Annual safety audit"],
  },
  {
    id: 5,
    title: "Home Lift Projects",
    category: "Home Lifts",
    location: "Villas & Independent Homes",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop",
    short: "Customized home elevators designed to enhance accessibility, comfort and convenience.",
    overview: "Compact luxury home lifts in glass, capsule and SS finishes that blend with interiors and need minimal civil work.",
    scope: ["Free site measurement", "Custom cabin design", "Minimal shaft work", "Family safety training"],
    features: ["Panoramic glass option", "Noiseless drive", "Battery backup", "Child-safe sensors"],
    points: ["G+1 to G+3 ideal", "Wheelchair friendly", "Elegant lighting"],
  },
  {
    id: 6,
    title: "Modernization Projects",
    category: "Modernization",
    location: "Old Lifts • Apartments & Hospitals",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop",
    short: "Upgrading existing elevator systems to improve performance, functionality and safety.",
    overview: "Convert old relay, noisy lifts into smooth VVVF lifts with new controller, doors, cabin and ARD at 40-60% of new cost.",
    scope: ["21-point audit", "Controller + drive upgrade", "Door & cabin renewal", "Re-testing & certification"],
    features: ["Microprocessor controller", "VVVF power saving", "Touch buttons", "ARD retrofit"],
    points: ["No shaft breaking", "3-5 days execution", "All brands upgraded"],
  },
  {
    id: 7,
    title: "Goods & Material Lift Projects",
    category: "Goods Lifts",
    location: "Warehouses & Commercial",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
    short: "Elevator installations designed to support efficient movement of goods and materials.",
    overview: "Practical goods lifts for warehouses, hotels, hospitals and retail with easy loading and dependable daily operation.",
    scope: ["Platform sizing", "Guide & buffer fixing", "Enclosure & gates", "Capacity testing"],
    features: ["500 kg to 2000 kg", "Wide opening doors", "Ground-level loading", "Emergency stop logic"],
    points: ["Dumb-waiter option", "Low-pit design", "AMC available"],
  },
  {
    id: 8,
    title: "Customized Lift Projects",
    category: "Customized",
    location: "Unique Architecture • Pan Tamil Nadu",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop",
    short: "Specialized elevator solutions developed according to unique architectural and operational requirements.",
    overview: "Capsule, glass, car, vacuum and designer lifts engineered around your architecture — not the other way round.",
    scope: ["Architect coordination", "3D cabin customization", "Special structure work", "Premium finishing"],
    features: ["Capsule / Glass design", "Car / Parking lifts", "Vacuum / Hydraulic", "Theme lighting"],
    points: ["One-to-one design", "Imported finishes", "Showcase installations"],
  },
];

/* ================= LIFT TYPE ICONS ================= */

const LiftIcon = ({ k }) => {
  const p = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (k === "home") return (
    <svg {...p}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M12 13v3M10.5 14.5L12 13l1.5 1.5M10.5 17.5L12 19l1.5-1.5" />
    </svg>
  );

  if (k === "stretcher") return (
    <svg {...p}>
      <path d="M3 17V7" />
      <path d="M3 12h18v5" />
      <circle cx="7" cy="19" r="1.6" />
      <circle cx="17" cy="19" r="1.6" />
      <path d="M12 12V9h4" />
    </svg>
  );

  if (k === "hospital") return (
    <svg {...p}>
      <path d="M4 21V5a2 2 0 012-2h12a2 2 0 012 2v16" />
      <path d="M2 21h20" />
      <path d="M12 8v6M9 11h6" />
    </svg>
  );

  if (k === "capsule") return (
    <svg {...p}>
      <rect x="7" y="2.5" width="10" height="19" rx="5" />
      <path d="M7 9h10M7 15h10" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  );

  if (k === "hydraulic") return (
    <svg {...p}>
      <path d="M12 2v8" />
      <rect x="8" y="10" width="8" height="5" rx="1" />
      <path d="M12 15v6M8 21h8M5 5l3 3M19 5l-3 3" />
    </svg>
  );

  if (k === "dumb") return (
    <svg {...p}>
      <path d="M4 16h16" />
      <path d="M6 16V9h12v7" />
      <path d="M12 9V6" />
      <circle cx="12" cy="4.5" r="1" />
      <path d="M9 20h6" />
    </svg>
  );

  if (k === "industrial") return (
    <svg {...p}>
      <path d="M3 21V10l5 3v-3l5 3V8h8v13" />
      <path d="M2 21h20" />
      <path d="M7 17h2M12 17h2M17 17h2" />
    </svg>
  );

  if (k === "vacuum") return (
    <svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
    </svg>
  );

  if (k === "goods") return (
    <svg {...p}>
      <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );

  return (
    <svg {...p}>
      <path d="M4 16v-4l2-5h11l3 4v5" />
      <circle cx="8" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
      <path d="M4 16h2M12 16h3" />
    </svg>
  );
};

/* ================= LIFT TYPES ================= */

const LIFT_TYPES = [
  { k: "home", name: "Home Lifts", desc: "Compact villa lifts" },
  { k: "stretcher", name: "Stretcher Lifts", desc: "Patient-size cabin" },
  { k: "hospital", name: "Hospital Lifts", desc: "Bed + attendant" },
  { k: "capsule", name: "Capsule Lifts", desc: "Panoramic glass" },
  { k: "hydraulic", name: "Hydraulic Lifts", desc: "Smooth heavy load" },
  { k: "dumb", name: "Dumb Waiter", desc: "Food & files" },
  { k: "industrial", name: "Industrial Lifts", desc: "Factory duty" },
  { k: "vacuum", name: "Vacuum Lifts", desc: "No pit, air-drive" },
  { k: "goods", name: "Goods Lifts", desc: "Up to 5 Ton" },
  { k: "car", name: "Car / Parking Lifts", desc: "Auto parking" },
];

/* ================= SERVICE PROCESS ================= */

const STEPS = [
  {
    n: "01",
    t: "Site Study & Design",
    d: "Shaft measurement, load study and transparent quotation within 24 hrs.",
  },
  {
    n: "02",
    t: "Engineering & Material",
    d: "98% on-time material with quality check during erection.",
  },
  {
    n: "03",
    t: "Installation & Testing",
    d: "Precision fitting, ARD setup, leveling and full-load safety testing.",
  },
  {
    n: "04",
    t: "Handover + AMC",
    d: "Client training, service book and dependable AMC support.",
  },
];

/* ================= MAIN COMPONENT ================= */

export default function Services() {
  const pageRef = useRef(null);
  const barRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const touchX = useRef(0);

  useEffect(() => {
    document.title = "Our Elevator Services | Shine Elevators Chennai & Trichy";
    window.scrollTo(0, 0);
  }, []);

  /* Scroll Progress + Reveal Animation */

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${pct / 100})`;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const els = pageRef.current
      ? pageRef.current.querySelectorAll(".rv")
      : [];

    let io;

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("rv-on");
              io.unobserve(e.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px",
        }
      );

      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("rv-on"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (io) io.disconnect();
    };
  }, []);

  /* Modal Lock + Keyboard Navigation */

  useEffect(() => {
    if (selected === null) return;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);

      if (e.key === "ArrowRight") {
        setSelected((v) => (v + 1) % PROJECTS.length);
      }

      if (e.key === "ArrowLeft") {
        setSelected((v) => (v - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const cur = selected !== null ? PROJECTS[selected] : null;

  return (
    <main ref={pageRef} className="sv-page">

      <div className="sv-progress">
        <span ref={barRef} className="sv-progress-bar" />
      </div>

      {/* HERO - SERVICES */}

      <section className="sv-hero">
        <div className="sv-hero-bg" aria-hidden="true">
          <span className="sv-blob sv-blob-1" />
          <span className="sv-blob sv-blob-2" />
          <span className="sv-grid-bg" />
        </div>

        <div className="sv-container sv-hero-grid">

          <div className="sv-hero-left">

            <h1 className="sv-title rv">
              Our <span className="sv-gold">Services</span>
            </h1>

            <p className="sv-sub rv">
              Complete Elevator Solutions Designed Around Safety, Performance and Reliability.
            </p>

            <p className="sv-desc rv">
              At Shine Elevators, we provide comprehensive elevator solutions
              for residential, commercial, healthcare and industrial buildings.
              From new lift installation and assembly to annual maintenance,
              modernization and customized elevator solutions, our experienced
              team focuses on delivering dependable performance, enhanced
              safety and long-term value for every building.
            </p>

            <div className="sv-hero-actions rv">
              <a href="#featured" className="sv-btn sv-btn-dark">
                Explore Our Services ↓
              </a>

              <a href="#portfolio" className="sv-btn sv-btn-gold">
                View Service Solutions →
              </a>
            </div>

            <div className="sv-mini-stats rv">
              <div className="sv-mini-stat">
                <strong>24 Hr</strong>
                <span>Mechanical Work Completion</span>
              </div>

              <div className="sv-mini-stat">
                <strong>8</strong>
                <span>Service Categories</span>
              </div>

              <div className="sv-mini-stat">
                <strong>10</strong>
                <span>Lift Types</span>
              </div>
            </div>

          </div>

          <div className="sv-hero-right rv">

            <div className="sv-hero-main-img">
              <img
                src="images/services-1.jpg"
                alt="Shine Elevators residential elevator solutions"
                loading="eager"
              />

              <span className="sv-hero-pill">
                ✓ Complete Elevator Solutions
              </span>
            </div>

            <div className="sv-hero-small-img">
              <img
                src="images/services-2.jpg"
                alt="Professional elevator installation and technical service"
                loading="lazy"
              />
            </div>

            <div className="sv-float-card sv-float-1">
              <strong>24 Hrs</strong>
              <small>Mechanical Work</small>
            </div>

            <div className="sv-float-card sv-float-2">
              <strong>ARD ✓</strong>
              <small>Safety-Focused Solutions</small>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICE HIGHLIGHT STRIP */}

      <div className="sv-strip" aria-hidden="true">
        <div className="sv-track">
          {[0, 1].map((n) => (
            <div className="sv-track-set" key={n}>
              <span><i /> New Lift Installation</span>
              <span><i /> Annual Maintenance</span>
              <span><i /> Modernization & Upgrades</span>
              <span><i /> Customized Lift Solutions</span>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED SERVICE ACHIEVEMENT */}

      <section id="featured" className="sv-featured">
        <div className="sv-container sv-feat-grid">

          <div className="sv-feat-img rv">
            <img
              src={FEATURED.image}
              alt={FEATURED.title}
              loading="lazy"
            />

            <span className="sv-24badge">
              <strong>24</strong>
              <small>HOURS<br />COMPLETED</small>
            </span>

            <span className="sv-feat-cat">
              {FEATURED.category}
            </span>
          </div>

          <div className="sv-feat-body">

            <span className="sv-eyebrow rv">
              {FEATURED.tag}
            </span>

            <h2 className="sv-h2 rv">
              {FEATURED.title}
            </h2>

            <p className="sv-loc rv">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>

              {FEATURED.location}
            </p>

            <span className="sv-line rv" />

            <p className="sv-text rv">
              {FEATURED.desc}
            </p>

            <ul className="sv-checks">
              {FEATURED.highlights.map((h, i) => (
                <li
                  key={h}
                  className="rv"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="sv-tick">✓</span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="sv-feat-btns rv">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://wa.me/919962215558?text=Hi%20Shine%20Elevators%2C%20I%20am%20interested%20in%20your%20elevator%20services."
                className="sv-btn sv-btn-gold"
              >
                Enquire About Our Services
              </a>

              <a
                href="tel:+919884849091"
                className="sv-btn sv-btn-outline"
              >
                Call 98848 49091
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICE PORTFOLIO */}

      <section id="portfolio" className="sv-portfolio">
        <div className="sv-container">

          <div className="sv-sec-head rv">
            <span className="sv-eyebrow">
              Our Service Portfolio
            </span>

            <h2 className="sv-h2">
              Comprehensive Elevator Solutions{" "}
              <span>For Every Building</span>
            </h2>

            <span className="sv-line-center" />

            <p>
              We provide a wide range of elevator services to meet the
              requirements of different buildings and industries. Explore
              our solutions and select any service to learn more about its
              scope, features and benefits.
            </p>
          </div>

          <div className="sv-grid">
            {PROJECTS.map((p, i) => (
              <article
                key={p.id}
                className="sv-card rv"
                style={{ transitionDelay: `${(i % 4) * 70}ms` }}
                onClick={() => setSelected(i)}
              >
                <div className="sv-card-img">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                  />

                  <span className="sv-card-cat">
                    {p.category}
                  </span>

                  <span className="sv-card-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="sv-card-zoom">
                    Read More +
                  </span>
                </div>

                <div className="sv-card-body">
                  <h3>{p.title}</h3>

                  <p>{p.short}</p>

                  <div className="sv-card-foot">
                    <span>{p.location.split("•")[0]}</span>
                    <span className="sv-more">Details →</span>
                  </div>
                </div>

                <span className="sv-shine" />
              </article>
            ))}
          </div>

          <p className="sv-note rv">
            * Our elevator solutions can be tailored to individual building
            requirements following a technical site assessment.
          </p>

        </div>
      </section>

      {/* LIFT TYPES */}

      <section className="sv-lifts">
        <div className="sv-container">

          <div className="sv-sec-head rv">
            <span className="sv-eyebrow">
              Lift Types We Build
            </span>

            <h2 className="sv-h2">
              One Team For <span>Every Lift Type</span>
            </h2>

            <span className="sv-line-center" />

            <p>
              From home elevators to industrial lifts, we offer solutions
              with safety features, customized cabins and maintenance support.
            </p>
          </div>

          <div className="sv-lift-grid">
            {LIFT_TYPES.map((l, i) => (
              <div
                key={l.name}
                className="sv-lift rv"
                style={{ transitionDelay: `${(i % 5) * 60}ms` }}
              >
                <span className="sv-lift-icon">
                  <LiftIcon k={l.k} />
                </span>

                <strong>{l.name}</strong>
                <small>{l.desc}</small>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SERVICE PROCESS */}

      <section className="sv-process">
        <div className="sv-container">

          <div className="sv-sec-head rv">
            <span className="sv-eyebrow">
              Our Service Process
            </span>

            <h2 className="sv-h2">
              Precision In <span>Every Step</span>
            </h2>
          </div>

          <div className="sv-steps">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="sv-step rv"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="sv-step-n">{s.n}</span>

                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="sv-cta">
        <div className="sv-container">

          <div className="sv-cta-box rv">

            <div>
              <h2>Looking For Reliable Elevator Services?</h2>

              <p>
                Get professional guidance, site assessment and a transparent
                quotation for your elevator requirements.
              </p>
            </div>

            <div className="sv-cta-btns">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://wa.me/919962215558"
                className="sv-btn sv-btn-gold"
              >
                WhatsApp Us
              </a>

              <Link to="/contact" className="sv-btn sv-btn-light">
                Contact Page
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICE DETAILS MODAL */}

      {cur && (
        <div
          className="sv-modal"
          onClick={() => setSelected(null)}
        >

          <button
            className="sv-m-close"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            ×
          </button>

          <button
            className="sv-m-nav sv-m-prev"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(
                (selected - 1 + PROJECTS.length) % PROJECTS.length
              );
            }}
            aria-label="Previous"
          >
            ‹
          </button>

          <div
            className="sv-modal-box"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const dx =
                e.changedTouches[0].clientX - touchX.current;

              if (dx < -40) {
                setSelected((selected + 1) % PROJECTS.length);
              }

              if (dx > 40) {
                setSelected(
                  (selected - 1 + PROJECTS.length) % PROJECTS.length
                );
              }
            }}
          >

            <div className="sv-m-img">
              <img
                key={cur.id}
                src={cur.image}
                alt={cur.title}
              />

              <span>{cur.category}</span>
            </div>

            <div className="sv-m-body">

              <h3>{cur.title}</h3>

              <p className="sv-m-loc">
                📍 {cur.location}
              </p>

              <span className="sv-m-label">
                Service Overview
              </span>

              <p className="sv-m-text">
                {cur.overview}
              </p>

              <span className="sv-m-label">
                Scope of Work
              </span>

              <ul>
                {cur.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              <span className="sv-m-label">
                Key Features
              </span>

              <div className="sv-m-chips">
                {cur.features.map((f) => (
                  <span key={f}>✓ {f}</span>
                ))}
              </div>

              <span className="sv-m-label">
                Service Highlights
              </span>

              <ul className="sv-m-hl">
                {cur.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <div className="sv-m-actions">
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/919962215558?text=${encodeURIComponent(
                    "Hi Shine Elevators, I am interested in: " + cur.title
                  )}`}
                  className="sv-btn sv-btn-gold"
                >
                  Enquire About This Service
                </a>

                <span className="sv-m-count">
                  {selected + 1} / {PROJECTS.length}
                </span>
              </div>

            </div>
          </div>

          <button
            className="sv-m-nav sv-m-next"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % PROJECTS.length);
            }}
            aria-label="Next"
          >
            ›
          </button>

        </div>
      )}

    </main>
  );
}
