
import React, { useEffect, useRef, useState } from "react";
import "./Clients.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { id: 1, name: "Deepam MedFirst Hospital", category: "Healthcare", logo: "/clients/deepam.png", initials: "DM" },
  { id: 2, name: "OrBion Pharmaceuticals Pvt Ltd", category: "Healthcare", logo: "/clients/orbion.png", initials: "OB" },
  { id: 3, name: "H2O Engineering & Technologies", category: "Engineering", logo: "/clients/h2o.png", initials: "H2" },
  { id: 4, name: "Iswarya Fertility Center", category: "Healthcare", logo: "/clients/iswarya.png", initials: "IF" },
  { id: 5, name: "Shiva Construction", category: "Construction", logo: "/clients/shiva.png", initials: "SC" },
  { id: 6, name: "RKP Multispeciality Hospital", category: "Healthcare", logo: "/clients/rkp.png", initials: "RK" },
  { id: 7, name: "Trinity Homes", category: "Construction", logo: "/clients/trinity.png", initials: "TH", dark: true },
  { id: 8, name: "SG Adhav Builders", category: "Construction", logo: "/clients/sg-adhav.png", initials: "SG" },
  { id: 9, name: "Pradeep Nursing Home", category: "Healthcare", logo: "/clients/pradeep.png", initials: "PN" },
  { id: 10, name: "Surya Constructions", category: "Construction", logo: "/clients/surya.png", initials: "SC" },
  { id: 11, name: "M.M. Builder's Construction", category: "Construction", logo: "/clients/mm-builders.png", initials: "MM" },
  { id: 12, name: "KKR Developers & Foundations", category: "Construction", logo: "/clients/kkr.png", initials: "KK" },
  { id: 13, name: "KPP Multispeciality Hospital", category: "Healthcare", logo: "/clients/kpp.png", initials: "KP" },
  { id: 14, name: "Raja Builders", category: "Construction", logo: "/clients/raja.png", initials: "RB" },
  { id: 15, name: "Hanu Homes", category: "Construction", logo: "/clients/hanu-homes.png", initials: "HH" },
  { id: 16, name: "GKR Builders", category: "Construction", logo: "/clients/gkr.png", initials: "GK"},
  { id: 17, name: "SRM Hospitals", category: "Healthcare", logo: "/clients/srm.png", initials: "SR" },
  { id: 18, name: "Freedom Homes Pvt Ltd", category: "Construction", logo: "/clients/freedom-homes.png", initials: "FH" },
  { id: 19, name: "VNOT Builders Engineering", category: "Construction", logo: "/clients/vnot.png", initials: "VN" },
];

const categories = ["All", "Healthcare", "Construction", "Engineering"];

// Approximate geographic positions for the displayed South Indian cities.
// Pin positions are calculated from longitude and latitude.
const footprintCities = [
  { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { name: "Trichy", lat: 10.7905, lon: 78.7047 },
  { name: "Madurai", lat: 9.9252, lon: 78.1198 },
  { name: "Tiruvannamalai", lat: 12.2253, lon: 79.0747 },
  { name: "Kanchipuram", lat: 12.8342, lon: 79.7036 },
  { name: "Tada", lat: 13.6288, lon: 79.9820 },
  { name: "Arakkonam", lat: 13.0840, lon: 79.6700 },
  { name: "Sholingur", lat: 13.1170, lon: 79.4200 },
  { name: "Mannargudi", lat: 10.6660, lon: 79.4500 },
  { name: "Coimbatore", lat: 11.0168, lon: 76.9558 },
  { name: "Tiruppur", lat: 11.1085, lon: 77.3411 },
  { name: "Mayiladuthurai", lat: 11.1018, lon: 79.6520 },
  { name: "Kumbakonam", lat: 10.9602, lon: 79.3845 },
];

const getPinPosition = (city) => ({
  left: `${((city.lon - 74) / 8.5) * 100}%`,
  top: `${((17.5 - city.lat) / 9.5) * 100}%`,
});

const Clients = () => {
  const pageRef = useRef(null);
  const firstRender = useRef(true);

  const [activeFilter, setActiveFilter] = useState("All");
  const [showTestimonial, setShowTestimonial] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);

  const filteredClients =
    activeFilter === "All"
      ? clients
      : clients.filter((client) => client.category === activeFilter);

  useEffect(() => {
    document.title = "Our Prestigious & Valuable Clients | Shine Elevators";
    window.scrollTo(0, 0);
  }, []);

  // Main GSAP animations
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let refreshFrame;

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".clients-hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          ".clients-hero-title",
          { y: 40, opacity: 0, duration: 0.8 },
          "-=0.3"
        )
        .from(
          ".clients-hero-subtitle",
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".clients-hero-desc",
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".hero-stat",
          {
            y: 20,
            opacity: 0,
            stagger: 0.08,
            duration: 0.6,
          },
          "-=0.3"
        );

      gsap.to(".clients-orb-1", {
        x: 30,
        y: -20,
        scale: 1.08,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".clients-orb-2", {
        x: -25,
        y: 25,
        scale: 1.06,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

      const reveal = (selector, vars, trigger, start = "top 88%") => {
        const elements = gsap.utils.toArray(
          root.querySelectorAll(selector)
        );

        if (!elements.length) return;

        gsap.from(elements, {
          ...vars,
          immediateRender: false,
          scrollTrigger: {
            trigger: trigger || elements[0],
            start,
            once: true,
          },
        });
      };

      reveal(".marquee-label", {
        x: -20,
        opacity: 0,
        duration: 0.7,
      }, ".clients-marquee");

      reveal(".filter-tab", {
        y: 18,
        opacity: 0,
        stagger: 0.06,
        duration: 0.5,
      }, ".filter-tabs");

      reveal(".showcase-header > *", {
        y: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
      }, ".clients-showcase");

      reveal(".client-card", {
        y: 30,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
      }, ".clients-grid", "top 90%");

      reveal(".legacy-wall-card", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
      }, ".legacy-walls");

      reveal(".footprint-header > *", {
        y: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
      }, ".clients-footprint");

      reveal(".footprint-map-wrap", {
        x: -40,
        opacity: 0,
        duration: 0.9,
      }, ".footprint-grid");

      reveal(".city-item", {
        x: 20,
        opacity: 0,
        stagger: 0.04,
        duration: 0.5,
      }, ".footprint-cities");

      gsap.from(".map-pin", {
        y: -24,
        opacity: 0,
        scale: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".footprint-map-wrap",
          start: "top 85%",
          once: true,
        },
      });
    }, root);

    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshFrame);
      ctx.revert();
    };
  }, []);

  // Filter animation and desktop hover tilt
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    if (firstRender.current) {
      firstRender.current = false;
    } else {
      gsap.fromTo(
        root.querySelectorAll(".client-card"),
        { y: 26, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.05,
          duration: 0.55,
          ease: "power3.out",
          overwrite: true,
          clearProps: "transform,opacity",
        }
      );
    }

    if (window.matchMedia("(hover: none)").matches) return;

    const cards = root.querySelectorAll(".client-card");
    const cleanups = [];

    cards.forEach((card) => {
      const onMove = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        gsap.to(card, {
          rotationY: x * 8,
          rotationX: -y * 8,
          y: -6,
          transformPerspective: 900,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const onLeave = () => {
        gsap.to(card, {
          rotationY: 0,
          rotationX: 0,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        });
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);

      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [activeFilter]);

  return (
    <main className="clients-page" ref={pageRef}>
      {/* HERO SECTION */}
      <section className="clients-hero">
        <div className="clients-hero-bg" aria-hidden="true">
          <div className="clients-orb clients-orb-1"></div>
          <div className="clients-orb clients-orb-2"></div>
          <div className="clients-grid-overlay"></div>
        </div>

        <div className="clients-container">
          <div className="clients-hero-inner">
            <span className="clients-hero-badge">
              <span className="badge-dot"></span>
              Trusted by Hospitals, Builders & Enterprises
            </span>

            <h1 className="clients-hero-title">
              Our <span>Prestigious Clients</span>
            </h1>

            <p className="clients-hero-subtitle">
              Our Valuable Clients Across Tamil Nadu, Karnataka, Andhra Pradesh
              & Puducherry
            </p>

            <p className="clients-hero-desc">
              Shine Elevators is proud to power vertical mobility for leading
              hospitals, residential communities, commercial complexes and
              industrial facilities. Every installation reflects our
              safety-first approach with ARD in all lifts, 98% on-time handover
              and lifetime service commitment.
            </p>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>19+</strong>
                <span>Prestigious Clients</span>
              </div>
              <div className="hero-stat">
                <strong>500+</strong>
                <span>Lifts Installed</span>
              </div>
              <div className="hero-stat">
                <strong>12+</strong>
                <span>Cities Footprint</span>
              </div>
              <div className="hero-stat">
                <strong>98%</strong>
                <span>On-Time Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="clients-marquee">
        <div className="marquee-label">TRUSTED PARTNERS •</div>

        <div className="marquee-track-wrap">
          <div className="marquee-track">
            {[...clients, ...clients].map((client, index) => (
              <span key={`${client.id}-${index}`} className="marquee-item">
                {client.name} <b>•</b>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT SHOWCASE */}
      <section className="clients-showcase">
        <div className="clients-container">
          <div className="showcase-header">
            <span className="section-tag">Clientele</span>

            <h2>
              Builders. Hospitals. Institutions.
              <br />
              <span>One Trusted Elevator Partner.</span>
            </h2>

            <p className="showcase-sub">
              Explore our growing network of trusted partnerships across
              multiple industries.
            </p>

            <div className="filter-tabs" role="group" aria-label="Filter clients">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${
                    activeFilter === cat ? "is-active" : ""
                  }`}
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={activeFilter === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="clients-grid">
            {filteredClients.map((client) => (
              <div key={client.id} className="client-card">
                <div
                  className={`client-logo-wrap ${
                    client.dark ? "is-dark" : ""
                  }`}
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="client-logo"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";

                      if (event.currentTarget.nextElementSibling) {
                        event.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }
                    }}
                  />

                  <div
                    className="client-logo-fallback"
                    style={{ display: "none" }}
                  >
                    <span>{client.initials}</span>
                  </div>
                </div>

                <h3 className="client-name">{client.name}</h3>
                <span className="client-category">{client.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT WALLS */}
      

      {/* SOUTH INDIA FOOTPRINT */}
      <section className="clients-footprint">
        <div className="clients-container">
          <div className="footprint-header">
            <span className="section-tag">Pan South India Presence</span>

            <h2>Our Footprint</h2>

            <p>
              From Chennai to Coimbatore, Trichy to Madurai, our expanding
              South India presence helps us deliver dependable elevator
              installation and ongoing service support.
            </p>
          </div>

          <div className="footprint-grid">
            <div className="footprint-map-wrap">
              <div className="map-heading">
                <span className="map-live-dot"></span>
                <span>Our Service Locations</span>
              </div>

              <div className="south-map">
                <svg
                  className="south-map-svg"
                  viewBox="0 0 800 700"
                  role="img"
                  aria-label="Illustrative South India map showing Shine Elevators locations"
                >
                  <defs>
                    <linearGradient id="landGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#EAF3FF" />
                      <stop offset="100%" stopColor="#D5E6FA" />
                    </linearGradient>
                    <pattern
                      id="mapGrid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="#AFC8E6"
                        strokeWidth="0.8"
                        opacity="0.35"
                      />
                    </pattern>
                  </defs>

                  <rect
                    x="0"
                    y="0"
                    width="800"
                    height="700"
                    fill="url(#mapGrid)"
                  />

                  {/* Illustrative South India land silhouette */}
                  <path
                    className="map-land"
                    d="M250 38
                       L350 30 440 55 520 72 590 105 630 150
                       660 205 680 265 665 320 650 365
                       630 410 610 460 580 510 555 560
                       520 610 480 660 450 690 420 655
                       395 610 370 570 340 525 315 480
                       285 440 260 395 230 355 205 310
                       190 260 180 210 190 160 210 110 Z"
                  />

                  <path
                    className="map-state-line"
                    d="M210 210 L330 240 470 225 610 250
                       M230 355 L370 345 510 360 650 365
                       M285 440 L420 430 580 455
                       M350 30 L360 160 370 260 370 345
                       M470 225 L480 360 450 500 420 655"
                  />

                  <text x="430" y="160" className="map-region-label">
                    ANDHRA PRADESH
                  </text>
                  <text x="460" y="320" className="map-region-label">
                    TAMIL NADU
                  </text>
                  <text x="285" y="320" className="map-region-label">
                    KERALA
                  </text>
                  <text x="300" y="180" className="map-region-label">
                    KARNATAKA
                  </text>
                </svg>

                {footprintCities.map((city) => (
                  <div
                    key={city.name}
                    className="map-pin"
                    style={getPinPosition(city)}
                    title={city.name}
                    aria-label={city.name}
                  >
                    <span className="map-pin-dot"></span>
                    <span className="map-pin-label">{city.name}</span>
                  </div>
                ))}

                <div className="map-scale-note">
                  <span className="map-scale-line"></span>
                  South India coverage
                </div>
              </div>

              <div className="map-footer">
                <span>
                  <i className="map-legend-dot"></i>
                  Listed service locations
                </span>
                <span>{footprintCities.length} Locations</span>
              </div>
            </div>

            <div className="footprint-cities">
              <div className="cities-heading">
                <span className="section-tag">Where We Work</span>
                <h3>Our Service Locations</h3>
                <p>Connecting businesses and communities across the region.</p>
              </div>

              <div className="cities-list">
                {footprintCities.map((city) => (
                  <div key={city.name} className="city-item">
                    <span className="city-tick">✓</span>
                    <span>{city.name}</span>
                  </div>
                ))}
              </div>

              <a href="/contact" className="footprint-cta">
                Become Our Next Client <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING TESTIMONIAL REEL */}
      {showTestimonial && (
        <aside className="testimonial-reel" aria-label="Client testimonial video">
          <div className="testimonial-reel-top">
            <div className="testimonial-reel-heading">
              <span className="testimonial-live-dot"></span>
              <div>
                <strong>Client Stories</strong>
                <small>Hear it from our clients</small>
              </div>
            </div>

            <button
              type="button"
              className="testimonial-close"
              onClick={() => setShowTestimonial(false)}
              aria-label="Close testimonial video"
              title="Close video"
            >
              ×
            </button>
          </div>

          <div className="testimonial-video-wrap">
            <video
              className="testimonial-video"
              src="/videos/client-testimonial.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              controls
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
              aria-label="Shine Elevators client testimonial"
            >
              Your browser does not support the video element.
            </video>

            {!videoPlaying && (
              <div className="testimonial-paused-label">Video paused</div>
            )}
          </div>

          <div className="testimonial-reel-bottom">
            <span>SHINE ELEVATORS</span>
            <span>Trusted. Safe. Reliable.</span>
          </div>
        </aside>
      )}

      {!showTestimonial && (
        <button
          type="button"
          className="testimonial-reopen"
          onClick={() => setShowTestimonial(true)}
          aria-label="Open client testimonial video"
          title="Watch client testimonial"
        >
          <span className="reopen-play">▶</span>
          <span>Client Stories</span>
        </button>
      )}
    </main>
  );
};

export default Clients;
