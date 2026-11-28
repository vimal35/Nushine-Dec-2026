import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "919962215558";

const serviceOptions = [
  "Lift Assembly & New Installation",
  "Annual Maintenance Contract (AMC)",
  "Modernization of Lifts",
  "Customized Lift Solutions",
  "On-Call Breakdown Service",
  "Servicing of Other Brand Lifts",
];

const liftTypeOptions = [
  "Home Lifts",
  "Passenger / Apartment Lifts",
  "Hospital / Stretcher Lifts",
  "Capsule Lifts",
  "Hydraulic Lifts",
  "Dumb Waiter",
  "Industrial / Goods Lifts",
  "Vacuum Lifts",
  "Car / Parking Lifts",
];

const locations = [
  {
    badge: "Headquarters",
    title: "Head Office – Chennai",
    addressLines: [
      "OLD NO. 2/234, NEW NO. 2/528A,",
      "Srinivasan Street, Nanmangalam,",
      "Chennai – 600129, Tamil Nadu.",
    ],
    mapQuery:
      "OLD NO 2/234 NEW NO 2/528A Srinivasan Street Nanmangalam Chennai 600129 Tamil Nadu",
    highlight: "Sales, Engineering & Corporate Operations",
  },
  {
    badge: "Regional Hub",
    title: "Branch Office – Trichy",
    addressLines: [
      "Door No. 37, 1st Main Road,",
      "Kalyanasundaram Nagar, Karumandapam,",
      "Trichy – 620001, Tamil Nadu.",
    ],
    mapQuery:
      "Door No 37 1st Main Road Kalyanasundaram Nagar Karumandapam Trichy 620001 Tamil Nadu",
    highlight: "Central Tamil Nadu Projects & AMC Support",
  },
  {
    badge: "Logistics & Spares",
    title: "Godown – Chennai",
    addressLines: [
      "No. 2/1337, Rose Nagar,",
      "Kovilambakkam,",
      "Chennai – 600117, Tamil Nadu.",
    ],
    mapQuery:
      "No 2/1337 Rose Nagar Kovilambakkam Chennai 600117 Tamil Nadu",
    highlight: "Inventory, Assemblies & 98% On-Time Dispatch",
  },
];

const initialFormState = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  serviceType: "Lift Assembly & New Installation",
  liftType: "Home Lifts",
  floors: "",
  message: "",
};

const Contact = () => {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState("");
  const [activeLocation, setActiveLocation] = useState(0);

  useEffect(() => {
    document.title =
      "Contact Shine Elevators | Elevator Installation, AMC & Lift Solutions";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let refreshFrame;
    const cleanups = [];

    const addListener = (el, event, handler) => {
      if (!el) return;
      el.addEventListener(event, handler);
      cleanups.push(() => el.removeEventListener(event, handler));
    };

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(root.querySelectorAll("[data-gsap]"), {
          clearProps: "all",
        });
        return;
      }

      /* Hero Entrance Timeline */
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".contact-hero-badge", {
          y: -24,
          opacity: 0,
          scale: 0.9,
          duration: 0.7,
        })
        .from(
          ".contact-hero-title",
          {
            y: 36,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.4"
        )
        .from(
          ".contact-hero-subtitle",
          {
            y: 26,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.45"
        )
        .from(
          ".contact-hero-desc",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.45"
        )
        .from(
          ".hero-quick-stat",
          {
            y: 24,
            opacity: 0,
            scale: 0.92,
            stagger: 0.1,
            duration: 0.6,
            ease: "back.out(1.7)",
            clearProps: "all",
          },
          "-=0.35"
        );

      /* Ambient Floating Orbs */
      gsap.to(".contact-orb-1", {
        x: 35,
        y: -25,
        scale: 1.08,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".contact-orb-2", {
        x: -30,
        y: 30,
        scale: 1.06,
        duration: 10,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1,
      });

      /* Scroll-Triggered Reveals */
      const scrollReveal = (selector, vars, triggerEl, start = "top 88%") => {
        const els = gsap.utils.toArray(root.querySelectorAll(selector));
        if (!els.length) return;
        gsap.from(els, {
          ...vars,
          clearProps: "all",
          immediateRender: false,
          scrollTrigger: {
            trigger: triggerEl || els[0],
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
      };

      scrollReveal(
        ".contact-info-panel .section-tag, .contact-info-panel .section-heading, .contact-info-panel .section-lead",
        {
          y: 28,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: "power3.out",
        },
        ".contact-main-grid"
      );

      scrollReveal(
        ".info-card",
        {
          x: -40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
        },
        ".contact-info-cards"
      );

      scrollReveal(
        ".contact-form-card",
        {
          y: 45,
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          ease: "power3.out",
        },
        ".contact-form-card"
      );

      scrollReveal(
        ".locations-header > *",
        {
          y: 26,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
        },
        ".locations-section"
      );

      scrollReveal(
        ".location-card-pro",
        {
          y: 40,
          opacity: 0,
          rotationX: 8,
          transformPerspective: 900,
          stagger: 0.14,
          duration: 0.8,
          ease: "power3.out",
        },
        ".locations-cards-grid"
      );

      /* Interactive Tilt & Magnetic Hover Effects */
      root.querySelectorAll(".info-card").forEach((card) => {
        const icon = card.querySelector(".info-card-icon");
        const onEnter = () => {
          gsap.to(card, { x: 6, duration: 0.3, ease: "power2.out" });
          if (icon) {
            gsap.to(icon, {
              rotation: -8,
              scale: 1.12,
              duration: 0.35,
              ease: "back.out(2)",
            });
          }
        };
        const onLeave = () => {
          gsap.to(card, { x: 0, duration: 0.35, ease: "power2.out" });
          if (icon) {
            gsap.to(icon, {
              rotation: 0,
              scale: 1,
              duration: 0.35,
              ease: "power2.out",
            });
          }
        };
        addListener(card, "mouseenter", onEnter);
        addListener(card, "mouseleave", onLeave);
      });

      root.querySelectorAll(".location-card-pro").forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotationY: x * 8,
            rotationX: -y * 8,
            y: -6,
            transformPerspective: 900,
            duration: 0.35,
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
        addListener(card, "mousemove", onMove);
        addListener(card, "mouseleave", onLeave);
      });
    }, root);

    refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      if (refreshFrame) {
        window.cancelAnimationFrame(refreshFrame);
      }
      cleanups.forEach((fn) => fn());
      context.revert();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submittedNotice) {
      setSubmittedNotice("");
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.city.trim()) {
      nextErrors.city = "Please enter your city or site location.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please share brief details about your requirement.";
    }
    return nextErrors;
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      "*New Elevator Enquiry – Shine Elevators*",
      "----------------------------------",
      `*Name:* ${formData.fullName.trim()}`,
      `*Mobile:* ${formData.phone.trim()}`,
      `*Email:* ${formData.email.trim() || "Not provided"}`,
      `*City / Location:* ${formData.city.trim()}`,
      `*Service Required:* ${formData.serviceType}`,
      `*Lift Type:* ${formData.liftType}`,
      `*Building / Floors:* ${formData.floors.trim() || "Not specified"}`,
      `*Requirement Details:* ${formData.message.trim()}`,
    ];

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedNotice(
      "Redirecting your enquiry to Shine Elevators WhatsApp (+91 99622 15558)..."
    );
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setSubmittedNotice("");
  };

  return (
    <main className="contact-page" ref={pageRef}>
      <section className="contact-hero">
        <div className="contact-hero-bg" aria-hidden="true">
          <div className="contact-orb contact-orb-1"></div>
          <div className="contact-orb contact-orb-2"></div>
          <div className="contact-grid-overlay"></div>
          <div className="contact-hero-line"></div>
        </div>

        <div className="contact-container">
          <div className="contact-hero-inner">
            <span className="contact-hero-badge" data-gsap>
              <span className="badge-pulse" aria-hidden="true"></span>
              Shine Elevators • Technical Consultation & Support
            </span>

            <h1 className="contact-hero-title" data-gsap>
              Contact <span>Shine Elevators</span>
            </h1>

            <p className="contact-hero-subtitle" data-gsap>
              Let&apos;s Discuss Your Elevator Requirements.
            </p>

            <p className="contact-hero-desc" data-gsap>
              Looking for professional elevator installation, maintenance,
              modernization or customized lift solutions? Get in touch with Shine
              Elevators. Our team is ready to understand your requirements,
              provide technical guidance and help you identify the right
              elevator solution for your building.
            </p>

            <div className="hero-quick-stats">
              <a href="tel:+919884849091" className="hero-quick-stat" data-gsap>
                <span className="stat-label">Direct Mobile</span>
                <span className="stat-value">+91 98848 49091</span>
              </a>
              <a href="tel:04422681091" className="hero-quick-stat" data-gsap>
                <span className="stat-label">Office Telephone</span>
                <span className="stat-value">044 2268 1091</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-quick-stat hero-quick-stat--whatsapp"
                data-gsap
              >
                <span className="stat-label">WhatsApp Enquiry Desk</span>
                <span className="stat-value">+91 99622 15558</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="contact-container">
          <div className="contact-main-grid">
            <div className="contact-info-panel">
              <span className="section-tag">Contact Information</span>
              <h2 className="section-heading">General Enquiries</h2>
              <p className="section-lead">
                Our team is available to assist you with project enquiries,
                service requests, maintenance support and business
                collaborations.
              </p>

              <div className="contact-info-cards">
                <div className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                  </div>
                  <div className="info-card-body">
                    <span className="info-card-label">Mobile Numbers</span>
                    <div className="info-card-links">
                      <a href="tel:+919884849091" className="info-card-link">+91 98848 49091</a>
                      <a href="tel:+919884993031" className="info-card-link">+91 98849 93031</a>
                    </div>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="info-card-body">
                    <span className="info-card-label">Office Telephone</span>
                    <a href="tel:04422681091" className="info-card-link">044 2268 1091</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div className="info-card-body">
                    <span className="info-card-label">Email Address</span>
                    <a href="mailto:elevatorshine@gmail.com" className="info-card-link">elevatorshine@gmail.com</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </div>
                  <div className="info-card-body">
                    <span className="info-card-label">Website</span>
                    <a href="https://www.shineelevators.in" target="_blank" rel="noopener noreferrer" className="info-card-link">www.shineelevators.in</a>
                  </div>
                </div>
              </div>

              <div className="contact-assurance-box">
                <div className="assurance-item"><span className="assurance-dot"></span><span>ARD Installed in All Lifts for Safety</span></div>
                <div className="assurance-item"><span className="assurance-dot"></span><span>98% On-Time Material Delivery & Handover</span></div>
                <div className="assurance-item"><span className="assurance-dot"></span><span>Customized Design & Multi-Brand AMC Support</span></div>
              </div>
            </div>

            <div className="contact-form-card">
              <div className="form-card-header">
                <div>
                  <span className="form-pill">Instant WhatsApp Connect</span>
                  <h2 className="form-title">Send Your Lift Enquiry</h2>
                  <p className="form-subtitle">
                    Fill in your project or service details. Submitting will
                    open WhatsApp directly with our technical desk (
                    <strong>+91 99622 15558</strong>).
                  </p>
                </div>
              </div>

              <form className="enquiry-form" onSubmit={handleWhatsAppSubmit} noValidate>
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="fullName">Full Name <span className="req">*</span></label>
                    <input id="fullName" name="fullName" type="text" placeholder="Enter your name" value={formData.fullName} onChange={handleChange} className={errors.fullName ? "has-error" : ""} />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Mobile / WhatsApp Number <span className="req">*</span></label>
                    <input id="phone" name="phone" type="tel" placeholder="+91 98XXX XXXXX" value={formData.phone} onChange={handleChange} className={errors.phone ? "has-error" : ""} />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} className={errors.email ? "has-error" : ""} />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="city">City / Site Location <span className="req">*</span></label>
                    <input id="city" name="city" type="text" placeholder="e.g., Chennai, Trichy" value={formData.city} onChange={handleChange} className={errors.city ? "has-error" : ""} />
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="serviceType">Service Required</label>
                    <select id="serviceType" name="serviceType" value={formData.serviceType} onChange={handleChange}>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="liftType">Lift Type</label>
                    <select id="liftType" name="liftType" value={formData.liftType} onChange={handleChange}>
                      {liftTypeOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="floors">Building Type / Number of Floors (Optional)</label>
                  <input id="floors" name="floors" type="text" placeholder="e.g., G+4 Residential / Commercial Building" value={formData.floors} onChange={handleChange} />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Project / Service Requirements <span className="req">*</span></label>
                  <textarea id="message" name="message" rows="4" placeholder="Tell us about shaft availability, capacity, AMC requirement, or modernization needs..." value={formData.message} onChange={handleChange} className={errors.message ? "has-error" : ""}></textarea>
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                {submittedNotice && (
                  <div className="form-success-banner" role="status">{submittedNotice}</div>
                )}

                <div className="form-actions">
                  <button type="submit" className="whatsapp-submit-btn">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.87-9.91 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                    </svg>
                    <span>Send Enquiry via WhatsApp</span>
                    <svg className="btn-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                  <button type="button" className="form-reset-btn" onClick={handleReset}>Clear Form</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="locations-section">
        <div className="contact-container">
          <div className="locations-header">
            <span className="section-tag">Our Locations</span>
            <h2 className="section-heading">Serving Across Chennai, Trichy & Beyond</h2>
            <p className="section-lead">
              Visit our Head Office, Regional Branch, or Logistics Godown for
              technical discussions, product inspections, and rapid service
              dispatch.
            </p>
          </div>

          <div className="locations-cards-grid">
            {locations.map((loc, index) => (
              <article key={loc.title} className={`location-card-pro ${activeLocation === index ? "is-active" : ""}`} onClick={() => setActiveLocation(index)}>
                <div className="location-card-top">
                  <span className="location-badge">{loc.badge}</span>
                  <div className="location-pin" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                </div>
                <h3 className="location-card-title">{loc.title}</h3>
                <p className="location-card-highlight">{loc.highlight}</p>
                <address className="location-card-address">
                  {loc.addressLines.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </address>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="location-map-link">
                  <span>Open in Google Maps</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;