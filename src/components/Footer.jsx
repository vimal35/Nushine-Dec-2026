
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./footer.css";

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "Clients", href: "/clients" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { name: "Lift Assembly", href: "/services#lift-assembly" },
  { name: "Installation", href: "/services#installation" },
  { name: "Annual Maintenance Contract (AMC)", href: "/services#amc" },
  { name: "Customization", href: "/services#customization" },
  { name: "Modernization of Lifts", href: "/services#modernization" },
  { name: "On-Call Services", href: "/services#on-call-services" },
  { name: "Servicing of Other Brand Lifts", href: "/services#other-brand-servicing" },
];

const locations = [
  {
    title: "Head Office – Chennai",
    address:
      "OLD NO. 2/234, NEW NO. 2/528A, Srinivasan Street, Nanmangalam, Chennai – 600129, Tamil Nadu.",
  },
  {
    title: "Branch Office – Trichy",
    address:
      "Door No. 37, 1st Main Road, Kalyanasundaram Nagar, Karumandapam, Trichy – 620001, Tamil Nadu.",
  },
  {
    title: "Godown – Chennai",
    address:
      "No. 2/1337, Rose Nagar, Kovilambakkam, Chennai – 600117, Tamil Nadu.",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);

  const handleNavigation = (event, href) => {
    if (
      !href ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return;
    }

    event.preventDefault();

    window.location.href = href;

    window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }, 50);
  };

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let refreshFrame;
    const eventCleanups = [];

    const getElements = (target) => {
      if (!target) return [];

      if (typeof target === "string") {
        return Array.from(footer.querySelectorAll(target));
      }

      return gsap.utils.toArray(target);
    };

    const addListener = (element, eventName, handler) => {
      if (!element) return;

      element.addEventListener(eventName, handler);

      eventCleanups.push(() => {
        element.removeEventListener(eventName, handler);
      });
    };

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(footer.querySelectorAll("[data-animate]"), {
          clearProps: "all",
        });
        return;
      }

      const reveal = (
        target,
        animation,
        trigger = footer,
        start = "top 90%"
      ) => {
        const elements = getElements(target);

        if (!elements.length) return;

        gsap.from(elements, {
          ...animation,
          immediateRender: false,
          scrollTrigger: {
            trigger,
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
      };

      // Background animations

      reveal(
        ".deco-orb-1",
        {
          scale: 0,
          opacity: 0,
          x: -100,
          duration: 1.8,
          ease: "power3.out",
        },
        footer
      );

      reveal(
        ".deco-orb-2",
        {
          scale: 0,
          opacity: 0,
          x: 100,
          duration: 1.8,
          ease: "power3.out",
          delay: 0.2,
        },
        footer
      );

      reveal(
        ".deco-grid-pattern",
        {
          opacity: 0,
          duration: 2,
          ease: "power2.out",
        },
        footer
      );

      // Brand animations

      reveal(".footer-brand-mark", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      }, footer, "top 85%");

      reveal(".footer-about-text", {
        y: 30,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.9,
        ease: "power3.out",
      }, footer, "top 85%");

      reveal(".social-link", {
        scale: 0,
        rotation: -90,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(3)",
      }, footer, "top 85%");

      // Heading animations

      getElements(".footer-heading").forEach((heading, index) => {
        const directions = [
          { x: -50, rotation: -5 },
          { x: 50, rotation: 5 },
          { y: -40, rotation: 0 },
          { x: 50, rotation: 5 },
        ];

        const direction = directions[index % directions.length];
        const underline = heading.querySelector(".heading-underline");

        reveal(
          heading,
          {
            x: direction.x || 0,
            y: direction.y || 0,
            opacity: 0,
            rotation: direction.rotation,
            duration: 0.8,
            ease: "power4.out",
          },
          heading,
          "top 92%"
        );

        if (underline) {
          reveal(
            underline,
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.7,
              ease: "power3.out",
            },
            heading,
            "top 92%"
          );
        }
      });

      // Quick links

      const quickLinksColumn = footer.querySelector(
        ".footer-grid > .footer-column:nth-child(2)"
      );

      reveal(
        ".footer-grid > .footer-column:nth-child(2) .footer-link",
        {
          x: -60,
          opacity: 0,
          rotationY: -15,
          transformPerspective: 800,
          stagger: { each: 0.06, from: "start" },
          duration: 0.7,
          ease: "power3.out",
        },
        quickLinksColumn || footer,
        "top 88%"
      );

      // Services

      const servicesColumn = footer.querySelector(
        ".footer-grid > .footer-column:nth-child(3)"
      );

      reveal(
        ".footer-grid > .footer-column:nth-child(3) .footer-link",
        {
          x: 60,
          opacity: 0,
          rotationY: 15,
          transformPerspective: 800,
          stagger: { each: 0.06, from: "start" },
          duration: 0.7,
          ease: "power3.out",
        },
        servicesColumn || footer,
        "top 88%"
      );

      reveal(
        ".specialization-item",
        {
          y: 16,
          opacity: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: "power3.out",
        },
        servicesColumn || footer,
        "top 88%"
      );

      reveal(
        ".footer-enquiry-note",
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        footer,
        "top 90%"
      );

      // Contact animations

      getElements(".contact-item").forEach((item, index) => {
        const icon = item.querySelector(".contact-icon");
        const content = item.querySelector(".contact-content");

        const itemAnimations = [
          { y: 50, rotation: -3, duration: 0.8 },
          { x: -70, scale: 0.9, duration: 0.8 },
          {
            x: 70,
            rotationY: 20,
            transformPerspective: 600,
            duration: 0.9,
          },
        ];

        const itemAnimation =
          itemAnimations[index % itemAnimations.length];

        reveal(
          item,
          {
            ...itemAnimation,
            opacity: 0,
            ease: "power4.out",
          },
          item,
          "top 93%"
        );

        if (icon) {
          reveal(
            icon,
            {
              scale: 0,
              rotation: index % 2 === 1 ? 360 : -180,
              duration: 0.7,
              ease: "back.out(2.5)",
            },
            item,
            "top 93%"
          );
        }

        if (content) {
          reveal(
            content,
            {
              x: index % 3 === 2 ? -20 : 30,
              y: index % 3 === 1 ? 20 : 0,
              opacity: 0,
              filter: "blur(4px)",
              duration: 0.6,
              ease: "power3.out",
            },
            item,
            "top 93%"
          );
        }
      });

      // Appointment button

      const appointmentButton = footer.querySelector(
        ".footer-appointment-btn"
      );

      reveal(
        appointmentButton,
        {
          scale: 0.5,
          y: 40,
          opacity: 0,
          rotation: -8,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        },
        appointmentButton || footer,
        "top 95%"
      );

      // Locations

      const locationsSection = footer.querySelector(
        ".footer-locations-section"
      );

      reveal(
        ".location-card",
        {
          y: 32,
          opacity: 0,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
        },
        locationsSection || footer,
        "top 92%"
      );

      // Bottom section

      const footerBottom = footer.querySelector(".footer-bottom");
      const footerCopyright = footer.querySelector(".footer-copyright");

      reveal(
        footerBottom,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        footerBottom || footer,
        "top 98%"
      );

      reveal(
        footerCopyright,
        {
          x: -40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        footerBottom || footer,
        "top 98%"
      );

      reveal(
        ".footer-bottom-link",
        {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: "power3.out",
        },
        footerBottom || footer,
        "top 98%"
      );

      reveal(
        ".footer-bottom-divider",
        {
          scale: 0,
          opacity: 0,
          stagger: 0.06,
          duration: 0.4,
          ease: "back.out(3)",
        },
        footerBottom || footer,
        "top 98%"
      );

      // Floating background effects

      const orbOne = getElements(".deco-orb-1");
      const orbTwo = getElements(".deco-orb-2");
      const gridPattern = getElements(".deco-grid-pattern");

      if (orbOne.length) {
        gsap.to(orbOne, {
          x: 30,
          y: -25,
          scale: 1.08,
          duration: 8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        gsap.to(orbOne, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      }

      if (orbTwo.length) {
        gsap.to(orbTwo, {
          x: -25,
          y: 30,
          scale: 1.05,
          duration: 10,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1,
        });

        gsap.to(orbTwo, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom top",
            scrub: 2.5,
          },
        });
      }

      if (gridPattern.length) {
        gsap.to(gridPattern, {
          backgroundPosition: "25px 25px",
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom top",
            scrub: 4,
          },
        });
      }

      // Social hover

      getElements(".social-link").forEach((link) => {
        const enterHandler = () =>
          gsap.to(link, {
            y: -6,
            rotation: -6,
            scale: 1.15,
            boxShadow: "0 14px 30px rgba(0, 0, 0, 0.35)",
            duration: 0.4,
            ease: "back.out(2)",
          });

        const leaveHandler = () =>
          gsap.to(link, {
            y: 0,
            rotation: 0,
            scale: 1,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            duration: 0.5,
            ease: "power3.out",
          });

        addListener(link, "mouseenter", enterHandler);
        addListener(link, "mouseleave", leaveHandler);
      });

      // Contact hover

      getElements(".contact-item").forEach((item) => {
        const icon = item.querySelector(".contact-icon");

        if (!icon) return;

        const enterHandler = () => {
          gsap.to(icon, {
            rotation: -8,
            scale: 1.12,
            backgroundColor: "#ffffff",
            color: "#bd8d39",
            duration: 0.4,
            ease: "back.out(2)",
          });

          gsap.to(item, {
            x: 5,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const leaveHandler = () => {
          gsap.to(icon, {
            rotation: 0,
            scale: 1,
            backgroundColor: "rgba(189, 141, 57, 0.10)",
            color: "#bd8d39",
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(item, {
            x: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        addListener(item, "mouseenter", enterHandler);
        addListener(item, "mouseleave", leaveHandler);
      });

      // Appointment button hover

      if (appointmentButton) {
        const buttonArrow = appointmentButton.querySelector(".btn-arrow");

        const enterHandler = () => {
          gsap.to(appointmentButton, {
            y: -5,
            scale: 1.03,
            boxShadow:
              "0 16px 40px rgba(0, 0, 0, 0.35), 0 0 22px rgba(189, 141, 57, 0.32)",
            duration: 0.4,
            ease: "power3.out",
          });

          if (buttonArrow) {
            gsap.to(buttonArrow, {
              x: 6,
              duration: 0.3,
              ease: "power2.out",
            });
          }
        };

        const leaveHandler = () => {
          gsap.to(appointmentButton, {
            y: 0,
            scale: 1,
            boxShadow:
              "0 6px 20px rgba(0, 0, 0, 0.2), 0 1px 0 rgba(255, 255, 255, 0.9) inset",
            duration: 0.5,
            ease: "power3.out",
          });

          if (buttonArrow) {
            gsap.to(buttonArrow, {
              x: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          }
        };

        addListener(appointmentButton, "mouseenter", enterHandler);
        addListener(appointmentButton, "mouseleave", leaveHandler);
      }

      // Link hover

      getElements(".footer-link").forEach((link) => {
        const arrow = link.querySelector(".link-arrow");

        const enterHandler = () => {
          gsap.to(link, {
            x: 6,
            duration: 0.3,
            ease: "power2.out",
          });

          if (arrow) {
            gsap.to(arrow, {
              width: 16,
              opacity: 1,
              rotation: 0,
              duration: 0.3,
              ease: "back.out(1.7)",
            });
          }
        };

        const leaveHandler = () => {
          gsap.to(link, {
            x: 0,
            duration: 0.3,
            ease: "power2.out",
          });

          if (arrow) {
            gsap.to(arrow, {
              width: 0,
              opacity: 0,
              duration: 0.25,
              ease: "power2.in",
            });
          }
        };

        addListener(link, "mouseenter", enterHandler);
        addListener(link, "mouseleave", leaveHandler);
      });

      // Heading underline hover

      getElements(".footer-heading").forEach((heading) => {
        const underline = heading.querySelector(".heading-underline");
        const parentColumn = heading.closest(".footer-column");

        if (!underline || !parentColumn) return;

        const enterHandler = () =>
          gsap.to(underline, {
            width: 60,
            duration: 0.5,
            ease: "power3.out",
          });

        const leaveHandler = () =>
          gsap.to(underline, {
            width: 32,
            duration: 0.4,
            ease: "power2.inOut",
          });

        addListener(parentColumn, "mouseenter", enterHandler);
        addListener(parentColumn, "mouseleave", leaveHandler);
      });

      // Bottom links hover

      getElements(".footer-bottom-link").forEach((link) => {
        const enterHandler = () =>
          gsap.to(link, {
            y: -2,
            color: "#ffffff",
            duration: 0.3,
            ease: "power2.out",
          });

        const leaveHandler = () =>
          gsap.to(link, {
            y: 0,
            color: "rgba(255, 255, 255, 0.68)",
            duration: 0.3,
            ease: "power2.out",
          });

        addListener(link, "mouseenter", enterHandler);
        addListener(link, "mouseleave", leaveHandler);
      });
    }, footer);

    refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      if (refreshFrame) {
        window.cancelAnimationFrame(refreshFrame);
      }

      eventCleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      {/* Background Decoration */}

      <div className="footer-decoration" aria-hidden="true">
        <div className="deco-orb deco-orb-1"></div>
        <div className="deco-orb deco-orb-2"></div>
        <div className="deco-orb deco-orb-3"></div>
        <div className="deco-grid-pattern"></div>
        <div className="deco-gradient-line"></div>
      </div>

      <div className="footer-container">
        <div className="footer-grid">

          {/* Brand Column */}

          <div className="footer-column footer-brand-column">
            <a
              href="/"
              className="footer-brand"
              aria-label="Nushine Elevators Pvt Ltd – Home"
              onClick={(event) => handleNavigation(event, "/")}
            >
              <span className="footer-brand-mark">
                <img
                  src="/images/nushine-elevators-logo-01.png"
                  alt="Nushine Elevators Pvt Ltd – Elegance in Motion"
                  className="footer-brand-logo"
                  width="240"
                  height="150"
                  loading="eager"
                  decoding="async"
                />
              </span>
            </a>

            <p className="footer-about-text">
              Looking for professional elevator installation, maintenance,
              modernization or customized lift solutions? Get in touch with
              Nushine Elevators. Our team is ready to understand your
              requirements, provide technical guidance and help you identify
              the right elevator solution for your building.
            </p>

            <div className="footer-social">

              <a
                href="https://www.shineelevators.in"
                className="social-link"
                aria-label="Nushine Elevators Website"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/"
                className="social-link"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"
                  aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/"
                className="social-link"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"
                  aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/"
                className="social-link"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"
                  aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>

            </div>
          </div>

          {/* Quick Links */}

          <div className="footer-column">
            <h3 className="footer-heading">
              Quick Links
              <span className="heading-underline"></span>
            </h3>

            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="footer-link"
                    onClick={(event) =>
                      handleNavigation(event, link.href)
                    }
                  >
                    <span className="link-arrow">
                      <svg width="10" height="10" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round"
                        aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </span>
                    <span className="link-text">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}

          <div className="footer-column">
            <h3 className="footer-heading">
              Our Services &amp; Specialization
              <span className="heading-underline"></span>
            </h3>

            <ul className="footer-links">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="footer-link"
                    onClick={(event) =>
                      handleNavigation(event, service.href)
                    }
                  >
                    <span className="link-arrow">
                      <svg width="10" height="10" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round"
                        aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </span>
                    <span className="link-text">{service.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}

          <div className="footer-column">
            <h3 className="footer-heading">
              Contact Information
              <span className="heading-underline"></span>
            </h3>

            <p className="footer-enquiry-note">
              <strong>General Enquiries:</strong> Our team is available to
              assist you with project enquiries, service requests,
              maintenance support and business collaborations.
            </p>

            <ul className="footer-contact">

              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>

                <div className="contact-content">
                  <span className="contact-label">Mobile Numbers</span>
                  <div className="contact-multi-links">
                    <a href="tel:+919884849091" className="contact-value contact-link">
                      +91 98848 49091
                    </a>
                    <span className="contact-sep">|</span>
                    <a href="tel:+919884993031" className="contact-value contact-link">
                      +91 98849 93031
                    </a>
                  </div>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>

                <div className="contact-content">
                  <span className="contact-label">Office Telephone</span>
                  <a href="tel:04422681091" className="contact-value contact-link">
                    044 2268 1091
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>

                <div className="contact-content">
                  <span className="contact-label">Email Address</span>
                  <a href="mailto:elevatorshine@gmail.com" className="contact-value contact-link">
                    elevatorshine@gmail.com
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>

                <div className="contact-content">
                  <span className="contact-label">Website</span>
                  <a
                    href="https://www.shineelevators.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-link"
                  >
                    www.shineelevators.in
                  </a>
                </div>
              </li>

            </ul>

            <a
              href="/contact"
              className="footer-appointment-btn"
              onClick={(event) => handleNavigation(event, "/contact")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>

              <span>Request Technical Guidance</span>

              <svg className="btn-arrow" width="14" height="14"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        {/* Locations */}

        <div className="footer-locations-section">
          <div className="section-mini-header">
            <h4 className="section-mini-title">Our Locations</h4>
            <span className="section-mini-line" aria-hidden="true"></span>
          </div>

          <div className="locations-grid">
            {locations.map((loc) => (
              <div key={loc.title} className="location-card">
                <div className="location-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>

                <div className="location-details">
                  <span className="location-title">{loc.title}</span>
                  <p className="location-address">{loc.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} <strong>Nushine Elevators Pvt Ltd</strong>.
            All rights reserved. Design &amp; Development by{" "}
            <a
              href="https://adlinkwebservices.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="developer-link"
            >
              Adlink Web Services
            </a>
          </p>

          <div className="footer-bottom-links">
            <a
              href="/privacy"
              className="footer-bottom-link"
              onClick={(event) => handleNavigation(event, "/privacy")}
            >
              Privacy Policy
            </a>

            <span className="footer-bottom-divider"></span>

            <a
              href="/terms"
              className="footer-bottom-link"
              onClick={(event) => handleNavigation(event, "/terms")}
            >
              Terms of Service
            </a>

            <span className="footer-bottom-divider"></span>

            <a
              href="/cookies"
              className="footer-bottom-link"
              onClick={(event) => handleNavigation(event, "/cookies")}
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
