
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Projects.css";

const API_BASE = (
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"
).replace(/\/$/, "");

const DEMO_PROJECTS = [
  {
    _id: "p1",
    title: "Residential Tower Passenger Lift",
    description:
      "8-passenger MRL lift for gated community with designer SS cabin, ARD backup and group control for smooth peak-hour movement.",
    location: "Nanmangalam, Chennai",
    image:
      "/images/Residential Tower Passenger Lift.jpg",
  },
  {
    _id: "p2",
    title: "Hospital Stretcher Lift",
    description:
      "Wide stretcher lift with VVVF drive, precise leveling and stainless hygienic cabin for safe patient transportation.",
    location: "Karumandapam, Trichy",
    image:
      "/images/Hospital Stretcher Lift.jpg",
  },
  {
    _id: "p3",
    title: "Villa Glass Home Lift",
    description:
      "Compact panoramic home lift with silent hydraulic drive, customized lighting and minimal civil work for G+2 villa.",
    location: "ECR, Chennai",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop",
  },
  {
    _id: "p4",
    title: "Commercial Office High-Speed Lift",
    description:
      "13-person commercial lift with designer ceiling, fireman operation and energy-saving drive for office tower.",
    location: "Guindy, Chennai",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop",
  },
  {
    _id: "p5",
    title: "24-Hour Mechanical Completion",
    description:
      "Basic lift complete mechanical work finished within 24 hours with precision alignment, testing and safety certification.",
    location: "Perungalathur - Gandhimathi Constructions",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80&auto=format&fit=crop",
  },
  {
    _id: "p6",
    title: "Industrial Goods Lift 2-Ton",
    description:
      "Heavy-duty goods platform with reinforced structure, collapsible gates and overload protection for factory use.",
    location: "Kovilambakkam, Chennai",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },
];

function normalize(item, index) {
  const fallback = DEMO_PROJECTS[index % DEMO_PROJECTS.length];

  return {
    _id: item._id || item.id || `project-${index}`,
    title: item.title || fallback.title,
    description:
      item.description || item.desc || fallback.description,
    location: item.location || item.city || fallback.location,
    image: item.image || item.imageUrl || item.photo || fallback.image,
  };
}

export default function Projects() {
  const pageRef = useRef(null);
  const barRef = useRef(null);
  const touchX = useRef(0);

  const [items, setItems] = useState(DEMO_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return items;

    return items.filter((project) =>
      `${project.title} ${project.description} ${project.location}`
        .toLowerCase()
        .includes(query)
    );
  }, [items, search]);

  useEffect(() => {
    document.title = "Our Projects | Shine Elevators Chennai & Trichy";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content =
      "Shine Elevators projects - residential, commercial, hospital, home and industrial lift installations across Tamil Nadu.";

    window.scrollTo(0, 0);
  }, []);

  // Load projects from backend. Demo projects remain available if API fails.
  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const response = await fetch(
          `${API_BASE}/api/projects?limit=100`
        );

        if (!response.ok) {
          throw new Error(`Projects API error: ${response.status}`);
        }

        const result = await response.json();

        const data = Array.isArray(result)
          ? result
          : result.data || result.projects || [];

        if (active && Array.isArray(data) && data.length > 0) {
          setItems(data.map(normalize));
        }
      } catch (error) {
        console.error("Unable to load projects:", error);
        // Keep demo projects visible when the API is unavailable.
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  // Scroll progress indicator
  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - root.clientHeight;
      const percentage =
        maxScroll > 0 ? root.scrollTop / maxScroll : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${percentage})`;
      }
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  // Modal keyboard controls
  useEffect(() => {
    if (selected === null || filtered.length === 0) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }

      if (event.key === "ArrowRight") {
        setSelected((value) => (value + 1) % filtered.length);
      }

      if (event.key === "ArrowLeft") {
        setSelected(
          (value) => (value - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected, filtered.length]);

  const currentProject =
    selected !== null ? filtered[selected] : null;

  const openProject = (index) => {
    setSelected(index);
  };

  const closeProject = () => {
    setSelected(null);
  };

  const previousProject = (event) => {
    event.stopPropagation();

    setSelected(
      (selected - 1 + filtered.length) % filtered.length
    );
  };

  const nextProject = (event) => {
    event.stopPropagation();

    setSelected((selected + 1) % filtered.length);
  };

  return (
    <main ref={pageRef} className="pj-page">
      <div className="pj-progress">
        <span ref={barRef} className="pj-progress-bar" />
      </div>

      {/* HERO */}
      <section className="pj-hero">
        <div className="pj-hero-bg" aria-hidden="true">
          <span className="pj-blob pj-blob-1" />
          <span className="pj-blob pj-blob-2" />
          <span className="pj-grid-bg" />
        </div>

        <div className="pj-container pj-hero-grid">
          <div>
           

           

            <h1 className="pj-title">
              Our <span>Projects</span>
            </h1>

            <p className="pj-sub">
              Precision. Safety. On-Time Execution Across Tamil Nadu.
            </p>

            <p className="pj-desc">
              Every installation reflects 22+ years of engineering —
              residential, commercial, hospital, industrial and
              customized lifts with ARD safety and 98% on-time handover.
            </p>

            <div className="pj-hero-actions">
              <a href="#all-projects" className="pj-btn pj-btn-dark">
                Explore Projects ↓
              </a>

              <a
                target="_blank"
                rel="noreferrer"
                href="https://wa.me/919962215558?text=Hi%20Shine%20Elevators%2C%20need%20project%20quotation."
                className="pj-btn pj-btn-gold"
              >
                Get Free Quote →
              </a>
            </div>

            <div className="pj-mini-stats">
              <div>
                <strong>{items.length}+</strong>
                <span>Showcased</span>
              </div>

              <div>
                <strong>500+</strong>
                <span>Installations</span>
              </div>

              <div>
                <strong>98%</strong>
                <span>On-Time</span>
              </div>
            </div>
          </div>

          <div className="pj-hero-right">
            <div className="pj-hero-main">
              <img
                src="images/project-1.jpg"
                alt="Featured elevator project"
              />

              <span>✓ Live Site • Tested & Handed Over</span>
            </div>

            <div className="pj-hero-small">
              <img
                src="images/project-2.jpg"
                alt="Engineer at work"
              />
            </div>

            <div className="pj-float">
              <strong>24 Hrs</strong>
              <small>Fastest Completion</small>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <div className="pj-strip" aria-hidden="true">
        <div className="pj-track">
          {[0, 1].map((number) => (
            <div className="pj-set" key={number}>
              <span><i />Residential</span>
              <span><i />Commercial</span>
              <span><i />Hospital</span>
              <span><i />Industrial</span>
              <span><i />Home Lifts</span>
            </div>
          ))}
        </div>
      </div>

      {/* PROJECT GRID */}
      <section id="all-projects" className="pj-grid-sec">
        <div className="pj-container">
          <div className="pj-sec-head">
            <span className="pj-eyebrow">Project Portfolio</span>

            <h2 className="pj-h2">
              Installations That <span>Speak Quality</span>
            </h2>

            <p>
              Image • Title • Description • Location — click any card
              for full view.
            </p>
          </div>

          <div className="pj-toolbar">
            <div className="pj-search">
              <span>⌕</span>

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search title, location..."
                aria-label="Search projects"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <span className="pj-count">
              {filtered.length} / {items.length} projects
            </span>
          </div>

          {loading ? (
            <div className="pj-grid">
              {[1, 2, 3, 4, 5, 6].map((number) => (
                <div key={number} className="pj-skel" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="pj-empty">
              <h3>No projects found</h3>
              <button type="button" onClick={() => setSearch("")}>
                Clear Search
              </button>
            </div>
          ) : (
            <div className="pj-grid">
              {filtered.map((project, index) => (
                <article
                  key={project._id}
                  className="pj-card"
                  style={{
                    transitionDelay: `${(index % 3) * 70}ms`,
                  }}
                  onClick={() => openProject(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProject(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${project.title}`}
                >
                  <div className="pj-img">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          DEMO_PROJECTS[
                            index % DEMO_PROJECTS.length
                          ].image;
                      }}
                    />

                    <span className="pj-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="pj-zoom">View +</span>
                  </div>

                  <div className="pj-body">
                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="pj-foot">
                      <span className="pj-loc">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>

                        {project.location}
                      </span>

                      <span className="pj-more">Details →</span>
                    </div>
                  </div>

                  <span className="pj-shine" />
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="pj-why">
        <div className="pj-container pj-why-grid">
          <div>
            <h2>Why Our Projects Stand Out</h2>

            <p>
              Systematic quality checks, ARD in all lifts, customized
              cabins and transparent handover with live demo.
            </p>

            <div className="pj-why-stats">
              <div>
                <strong>500+</strong>
                <span>Installations</span>
              </div>

              <div>
                <strong>350+</strong>
                <span>Under AMC</span>
              </div>

              <div>
                <strong>22+</strong>
                <span>Years Exp.</span>
              </div>
            </div>
          </div>

          <div className="pj-cta-card">
            <h3>Have Similar Requirement?</h3>

            <p>Get site study & quotation in 24 hrs.</p>

            <div>
              <a
                className="pj-btn pj-btn-gold"
                target="_blank"
                rel="noreferrer"
                href="https://wa.me/919962215558"
              >
                WhatsApp Us
              </a>

              <Link className="pj-btn pj-btn-dark" to="/contact">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL MODAL */}
      {currentProject && (
        <div className="pj-modal" onClick={closeProject}>
          <button
            type="button"
            className="pj-m-close"
            onClick={closeProject}
            aria-label="Close project details"
          >
            ×
          </button>

          <button
            type="button"
            className="pj-m-nav pj-prev"
            onClick={previousProject}
            aria-label="Previous project"
          >
            ‹
          </button>

          <div
            className="pj-box"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => {
              touchX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const difference =
                event.changedTouches[0].clientX - touchX.current;

              if (difference < -40) {
                setSelected((selected + 1) % filtered.length);
              }

              if (difference > 40) {
                setSelected(
                  (selected - 1 + filtered.length) % filtered.length
                );
              }
            }}
          >
            <div className="pj-m-img">
              <img
                key={currentProject._id}
                src={currentProject.image}
                alt={currentProject.title}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = DEMO_PROJECTS[0].image;
                }}
              />
            </div>

            <div className="pj-m-body">
              <h3>{currentProject.title}</h3>

              <p className="pj-m-loc">
                📍 {currentProject.location}
              </p>

              <span className="pj-m-label">
                Project Description
              </span>

              <p className="pj-m-text">
                {currentProject.description}
              </p>

              <div className="pj-m-actions">
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/919962215558?text=${encodeURIComponent(
                    `Hi Shine Elevators, interested in: ${currentProject.title} (${currentProject.location})`
                  )}`}
                  className="pj-btn pj-btn-gold"
                >
                  Enquire This Project
                </a>

                <span>
                  {selected + 1} / {filtered.length}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="pj-m-nav pj-next"
            onClick={nextProject}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
