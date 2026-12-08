import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./gallery.css";

gsap.registerPlugin(ScrollTrigger);

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"
).replace(/\/$/, "");

const getImageUrl = (image) => {
  if (!image || typeof image !== "string") return "";
  if (/^(https?:\/\/|blob:|data:)/i.test(image)) return image;
  return `${BACKEND_URL}/${image.replace(/^\/+/, "")}`;
};

const normalizeCategory = (category) => {
  if (!category) return "Project";
  if (typeof category === "string") return category;
  return category.name || "Project";
};

export default function Gallery() {
  const pageRef = useRef(null);

  const [active, setActive] = useState("All Projects");
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState({
    open: false,
    index: 0,
  });

  // FETCH CATEGORIES
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE}/gallery/categories`);

        if (!response.ok) {
          throw new Error("Category loading failed");
        }

        const data = await response.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Gallery categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // FETCH GALLERY IMAGES
  useEffect(() => {
    let cancelled = false;

    const fetchGallery = async () => {
      setLoading(true);

      try {
        const params = new URLSearchParams({ limit: "200" });

        if (active !== "All Projects") {
          params.set("category", active);
        }

        const response = await fetch(
          `${API_BASE}/gallery?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to load gallery");
        }

        const result = await response.json();

        const data =
          Array.isArray(result) ||
          Array.isArray(result?.data) ||
          Array.isArray(result?.gallery)
            ? result.data || result.gallery || result
            : [];

        if (!cancelled) {
          setImages(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Gallery loading error:", error);

        if (!cancelled) {
          setImages([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchGallery();

    return () => {
      cancelled = true;
    };
  }, [active]);

  // PAGE SETTINGS
  useEffect(() => {
    document.title = "Our Project Gallery | Nushine Elevators";
    window.scrollTo(0, 0);
  }, []);

  // HERO ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gh-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".gh-title h1", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".gh-title p", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        clearProps: "all",
      });

      gsap.from(".gh-stats > div", {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        delay: 0.3,
        clearProps: "all",
      });

      gsap.to(".gh-orb1", {
        x: 30,
        y: -20,
        scale: 1.08,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".gh-orb2", {
        x: -30,
        y: 30,
        scale: 1.07,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // GRID ANIMATION
  useEffect(() => {
    if (!images.length || loading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".g-card",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".g-grid",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, pageRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [images, loading]);

  const open = (index) => {
    setLightbox({
      open: true,
      index,
    });
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    setLightbox({
      open: false,
      index: 0,
    });
    document.body.style.overflow = "";
  };

  const next = () => {
    if (!images.length) return;

    setLightbox((current) => ({
      ...current,
      index: (current.index + 1) % images.length,
    }));
  };

  const prev = () => {
    if (!images.length) return;

    setLightbox((current) => ({
      ...current,
      index: (current.index - 1 + images.length) % images.length,
    }));
  };

  // KEYBOARD CONTROLS
  useEffect(() => {
    const onKeyDown = (event) => {
      if (!lightbox.open) return;

      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox.open, images.length]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <main className="gallery-page" ref={pageRef}>
      {/* HERO */}
      <section className="gallery-hero">
        <div className="gh-bg" aria-hidden="true">
          <div className="gh-orb gh-orb1"></div>
          <div className="gh-orb gh-orb2"></div>
          <div className="gh-grid"></div>
        </div>

        <div className="gallery-container">
          <div className="gh-title">
            <span className="gh-badge">
              ✦ Nushine Elevators • Project Gallery
            </span>

            <h1>
              Our <span>Gallery</span>
            </h1>

            <p>
              Explore our elevator installations, completed projects
              and engineering solutions across residential, commercial
              and industrial spaces.
            </p>

            <div className="gh-stats">
              <div>
                <strong>{images.length}</strong>
                <span>Displayed Projects</span>
              </div>

              <div>
                <strong>{categories.length}</strong>
                <span>Categories</span>
              </div>

              <div>
                <strong>India</strong>
                <span>Service Reach</span>
              </div>

              <div>
                <strong>100%</strong>
                <span>Safety Focused</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="g-filter-sec">
        <div className="gallery-container">
          <div className="g-tabs">
            <button
              type="button"
              className={active === "All Projects" ? "active" : ""}
              onClick={() => setActive("All Projects")}
              aria-pressed={active === "All Projects"}
            >
              All Projects
            </button>

            {categories.map((category) => {
              const categoryName = normalizeCategory(category?.name);

              return (
                <button
                  type="button"
                  key={category._id || categoryName}
                  className={active === categoryName ? "active" : ""}
                  onClick={() => setActive(categoryName)}
                  aria-pressed={active === categoryName}
                >
                  {categoryName}
                </button>
              );
            })}
          </div>

          <div className="g-count">
            {images.length} Projects • <span>{active}</span>
          </div>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="g-grid-sec">
        <div className="gallery-container">
          {loading ? (
            <div className="g-empty">
              <div className="g-loader"></div>
              Loading our projects...
            </div>
          ) : images.length === 0 ? (
            <div className="g-empty">
              <span className="g-empty-icon">▧</span>
              <h3>No Projects Available</h3>
              <p>
                Projects in this category will appear here once uploaded.
              </p>
            </div>
          ) : (
            <div className="g-grid">
              {images.map((item, index) => {
                const categoryName = normalizeCategory(item.category);
                const title = item.title || "Nushine Elevators Project";
                const location = item.location || "India";

                return (
                  <button
                    type="button"
                    key={item._id || index}
                    className="g-card"
                    onClick={() => open(index)}
                    aria-label={`View ${title}`}
                  >
                    <div className="g-img">
                      <img
                        src={getImageUrl(item.image)}
                        alt={
                          item.imageAlt ||
                          item.title ||
                          "Nushine Elevators project"
                        }
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.visibility = "hidden";
                        }}
                      />

                      <span className="g-cat">{categoryName}</span>

                      <div className="g-hover">
                        <span className="g-view">View Project ↗</span>
                      </div>

                      <div className="g-shine"></div>
                    </div>

                    <div className="g-card-details">
                      <h3>{title}</h3>

                      <span className="g-location">
                        <span>⌖</span> {location}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox.open && images[lightbox.index] && (
        <div className="g-lightbox" onClick={close}>
          <button
            type="button"
            className="g-lb-close"
            onClick={close}
            aria-label="Close gallery"
          >
            ✕
          </button>

          <button
            type="button"
            className="g-lb-nav g-lb-prev"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <button
            type="button"
            className="g-lb-nav g-lb-next"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            ›
          </button>

          <div
            className="g-lb-box"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={getImageUrl(images[lightbox.index].image)}
              alt={
                images[lightbox.index].imageAlt ||
                images[lightbox.index].title ||
                "Gallery image"
              }
            />

            <div className="g-lb-info">
              <div>
                <span className="g-lb-cat">
                  {normalizeCategory(images[lightbox.index].category)}
                </span>

                <h3>
                  {images[lightbox.index].title ||
                    "Nushine Elevators Project"}
                </h3>

                <p>
                  {images[lightbox.index].location || "India"}
                </p>
              </div>

              <span className="g-lb-meta">
                {lightbox.index + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}