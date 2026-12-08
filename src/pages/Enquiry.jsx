import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Enquiry.css";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  SETTINGS – edit these values                                       */
/* ------------------------------------------------------------------ */

/* WhatsApp number that receives every enquiry (+91 98848 49091) */
const WHATSAPP_NUMBER = "919884849091";
const WHATSAPP_DISPLAY = "+91 98848 49091";

/* Left-side image: save your photo at  public/images/shine-elevators-enquiry.jpg  */
const ENQUIRY_IMAGE = "/images/shine-elevators-contact.jpg";
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 640'>
<defs>
<linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#032046'/><stop offset='1' stop-color='#0A4C8F'/></linearGradient>
<linearGradient id='door' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#C9D6E6'/><stop offset='0.5' stop-color='#F4F8FD'/><stop offset='1' stop-color='#B7C7DB'/></linearGradient>
</defs>
<rect width='800' height='640' fill='url(#bg)'/>
<rect x='210' y='70' width='380' height='520' rx='10' fill='#0B1F3A'/>
<rect x='230' y='90' width='340' height='480' fill='#E8EFF8'/>
<rect x='240' y='100' width='155' height='460' fill='url(#door)'/>
<rect x='405' y='100' width='155' height='460' fill='url(#door)'/>
<rect x='396' y='100' width='8' height='460' fill='#7E94AE'/>
<rect x='340' y='28' width='120' height='34' rx='8' fill='#02A3FD'/>
<polygon points='388,50 400,36 412,50' fill='#fff'/>
<rect x='620' y='280' width='34' height='80' rx='10' fill='#F4F8FD'/>
<circle cx='637' cy='306' r='7' fill='#02A3FD'/><circle cx='637' cy='336' r='7' fill='#7ED6FF'/>
</svg>`);

/* Google Business Profile summary – put your real numbers / link here */
const GMB_RATING = "5.0";
const GMB_REVIEW_COUNT = "Google reviews";
const GOOGLE_REVIEW_URL = "https://g.page/r/YOUR_GOOGLE_REVIEW_ID/review"; /* replace with your real link */

/*
  VIDEO TESTIMONIALS – REEL FORMAT (9:16)
  Put mp4 files in  public/videos/  and optional poster images in  public/images/
  Replace the placeholder names / place / quote with REAL customer details.
*/
const reels = [
  { id: 1, name: "Customer Name", place: "Chennai", tag: "Home Lift", video: "/videos/reel-1.mp4", poster: "/images/reel-1.jpg" },
  { id: 2, name: "Customer Name", place: "Trichy", tag: "Passenger Lift", video: "/videos/reel-2.mp4", poster: "/images/reel-2.jpg" },
  { id: 3, name: "Customer Name", place: "Chennai", tag: "AMC Service", video: "/videos/reel-3.mp4", poster: "/images/reel-3.jpg" },
  { id: 4, name: "Customer Name", place: "Trichy", tag: "Modernization", video: "/videos/reel-4.mp4", poster: "/images/reel-4.jpg" },
];

/*
  GOOGLE REVIEWS (GMB style, text) – copy real reviews from your Google Business Profile.
*/
const reviews = [
  { id: 1, name: "Customer Name", meta: "Local Guide · 18 reviews", time: "2 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
  { id: 2, name: "Customer Name", meta: "12 reviews · 4 photos", time: "3 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
  { id: 3, name: "Customer Name", meta: "Local Guide · 31 reviews", time: "4 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
  { id: 4, name: "Customer Name", meta: "6 reviews", time: "5 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
  { id: 5, name: "Customer Name", meta: "Local Guide · 9 reviews", time: "6 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
  { id: 6, name: "Customer Name", meta: "3 reviews", time: "7 months ago", rating: 5, text: "Replace this with the customer's real Google review text about their Nushine Elevators experience." },
];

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

const initialFormState = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  serviceTypes: [],
  liftTypes: [],
  floors: "",
  message: "",
};

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

const GoogleLogo = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Stars = ({ count = 5, size = 16 }) => (
  <span className="enq-stars" role="img" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < count ? "#FBBC04" : "#DADCE0"} aria-hidden="true">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </span>
);

const avatarColors = ["#1A73E8", "#188038", "#D93025", "#A142F4", "#E37400", "#007B83"];

const ReelCard = ({ reel }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v || failed) return;
    if (v.paused) {
      document.querySelectorAll(".enq-reel-video").forEach((o) => o !== v && o.pause());
      v.muted = false;
      setMuted(false);
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <article className="enq-reel-card">
      <div className="enq-reel-frame">
        <video
          ref={videoRef}
          className="enq-reel-video"
          src={reel.video}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />

        {failed && <div className="enq-reel-missing">Video coming soon</div>}

        <button type="button" className="enq-reel-tap" onClick={toggle} aria-label={playing ? `Pause video by ${reel.name}` : `Play video by ${reel.name}`}>
          {!playing && !failed && (
            <span className="enq-play-circle">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          )}
        </button>

        <span className="enq-reel-tag">{reel.tag}</span>

        {playing && (
          <button type="button" className="enq-reel-mute" onClick={toggleMute} aria-label={muted ? "Unmute video" : "Mute video"}>
            {muted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
            )}
          </button>
        )}

        <div className="enq-reel-info">
          <span className="enq-reel-name">{reel.name}</span>
          <span className="enq-reel-place">{reel.place} • Verified customer</span>
          <Stars count={5} size={14} />
        </div>
      </div>
    </article>
  );
};

const ReviewCard = ({ review, index }) => {
  const [expanded, setExpanded] = useState(false);
  const initial = review.name.trim().charAt(0).toUpperCase() || "G";
  const longText = review.text.length > 140;

  return (
    <article className="enq-review-card">
      <div className="enq-gmb-head">
        <span className="enq-gmb-avatar" style={{ background: avatarColors[index % avatarColors.length] }} aria-hidden="true">{initial}</span>
        <div className="enq-gmb-who">
          <span className="enq-gmb-name">{review.name}</span>
          <span className="enq-gmb-meta">{review.meta}</span>
        </div>
        <span className="enq-gmb-g" aria-hidden="true"><GoogleLogo size={20} /></span>
      </div>
      <div className="enq-gmb-rating-row">
        <Stars count={review.rating} size={15} />
        <span className="enq-gmb-time">{review.time}</span>
      </div>
      <p className={`enq-gmb-text ${expanded ? "is-expanded" : ""}`}>{review.text}</p>
      {longText && !expanded && (
        <button type="button" className="enq-gmb-more" onClick={() => setExpanded(true)}>More</button>
      )}
    </article>
  );
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

const Enquiry = () => {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState("");
  const [imgSrc, setImgSrc] = useState(ENQUIRY_IMAGE);

  useEffect(() => {
    document.title = "Enquiry | Nushine Elevators | Elevator Installation, AMC & Lift Solutions";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let refreshFrame;

    const context = gsap.context(() => {
      if (reduceMotion) return;

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".enq-hero-badge", { y: -20, opacity: 0, duration: 0.6 })
        .from(".enq-hero-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.35")
        .from(".enq-hero-desc", { y: 22, opacity: 0, duration: 0.7 }, "-=0.45")
        .from(".enq-hero-point", { y: 18, opacity: 0, stagger: 0.1, duration: 0.55, clearProps: "all" }, "-=0.4");

      gsap.to(".enq-orb-1", { x: 35, y: -25, scale: 1.08, duration: 8, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".enq-orb-2", { x: -30, y: 30, scale: 1.06, duration: 10, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1 });

      const reveal = (selector, vars, trigger, start = "top 88%") => {
        const els = gsap.utils.toArray(root.querySelectorAll(selector));
        if (!els.length) return;
        gsap.from(els, {
          ...vars,
          clearProps: "all",
          immediateRender: false,
          scrollTrigger: {
            trigger: trigger || els[0],
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
      };

      reveal(".enq-visual", { y: 36, opacity: 0, duration: 0.85, ease: "power3.out" }, ".enq-form-grid");
      reveal(".enq-form-card", { y: 44, opacity: 0, duration: 0.85, ease: "power3.out" }, ".enq-form-card");
      reveal(".enq-reels-head > *", { y: 24, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out" }, ".enq-reels-section");
      reveal(".enq-reel-card", { y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }, ".enq-reels-track");
      reveal(".enq-reviews-head > *", { y: 24, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out" }, ".enq-reviews-section");
      reveal(".enq-review-card", { y: 32, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out" }, ".enq-reviews-grid");
    }, root);

    refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submittedNotice) setSubmittedNotice("");
  };

  const toggleOption = (field, option) => {
    setFormData((prev) => {
      const current = prev[field];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [field]: next };
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    if (submittedNotice) setSubmittedNotice("");
  };

  const validateForm = () => {
    const next = {};
    if (!formData.fullName.trim()) next.fullName = "Please enter your full name.";
    if (formData.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid 10-digit mobile number.";
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!formData.city.trim()) next.city = "Please enter your city or site location.";
    if (formData.serviceTypes.length === 0) next.serviceTypes = "Please select at least one service.";
    if (formData.liftTypes.length === 0) next.liftTypes = "Please select at least one lift type.";
    if (!formData.message.trim()) next.message = "Please share brief details about your requirement.";
    return next;
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      "*New Elevator Enquiry – Nushine Elevators*",
      "----------------------------------",
      `*Name:* ${formData.fullName.trim()}`,
      `*Mobile:* ${formData.phone.trim()}`,
      `*Email:* ${formData.email.trim() || "Not provided"}`,
      `*City / Location:* ${formData.city.trim()}`,
      `*Service Required:* ${formData.serviceTypes.join(", ")}`,
      `*Lift Type:* ${formData.liftTypes.join(", ")}`,
      `*Building / Floors:* ${formData.floors.trim() || "Not specified"}`,
      `*Requirement Details:* ${formData.message.trim()}`,
      "----------------------------------",
      "_Sent from www.shineelevators.in_",
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedNotice(
      `Opening WhatsApp with your enquiry for Nushine Elevators (${WHATSAPP_DISPLAY}). Please tap Send in WhatsApp to complete it.`
    );
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setSubmittedNotice("");
  };

  const renderChipGroup = (field, options, legend) => (
    <fieldset className="enq-chip-fieldset">
      <legend>
        {legend} <span className="enq-req">*</span>
        <span className="enq-chip-hint">Select all that apply</span>
      </legend>
      <div className="enq-chip-grid">
        {options.map((option) => {
          const checked = formData[field].includes(option);
          return (
            <label key={option} className={`enq-chip ${checked ? "is-selected" : ""}`}>
              <input type="checkbox" checked={checked} onChange={() => toggleOption(field, option)} />
              <span className="enq-chip-box" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span className="enq-chip-text">{option}</span>
            </label>
          );
        })}
      </div>
      {errors[field] && <span className="enq-field-error">{errors[field]}</span>}
    </fieldset>
  );

  return (
    <main className="enq-page" ref={pageRef}>
      {/* ---------------- HERO ---------------- */}
      <section className="enq-hero">
        <div className="enq-hero-bg" aria-hidden="true">
          <div className="enq-orb enq-orb-1"></div>
          <div className="enq-orb enq-orb-2"></div>
          <div className="enq-grid-overlay"></div>
        </div>

        <div className="enq-container">
          <div className="enq-hero-inner">
            <span className="enq-hero-badge">
              <span className="enq-badge-pulse" aria-hidden="true"></span>
              Free Technical Consultation
            </span>
            <h1 className="enq-hero-title">
              Enquire About Your <span>Elevator Project</span>
            </h1>
            <p className="enq-hero-desc">
              Tell us what you need — new installation, AMC, modernization or a
              customized lift. Our team replies on WhatsApp with technical
              guidance for your building.
            </p>
            <div className="enq-hero-points">
              <span className="enq-hero-point">ARD safety in all lifts</span>
              <span className="enq-hero-point">98% on-time delivery</span>
              <span className="enq-hero-point">Multi-brand AMC support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FORM SECTION ---------------- */}
      <section className="enq-form-section" id="enquiry-form">
        <div className="enq-container">
          <div className="enq-form-grid">
            <aside className="enq-side">
              <figure className="enq-visual">
                <img
                  src={imgSrc}
                  alt="Modern passenger elevator installed by Nushine Elevators"
                  loading="lazy"
                  onError={() => imgSrc !== FALLBACK_IMAGE && setImgSrc(FALLBACK_IMAGE)}
                />
                <div className="enq-visual-shade" aria-hidden="true"></div>
                <span className="enq-visual-chip">ARD Safety in All Lifts</span>
                <figcaption className="enq-visual-caption">
                  <span className="enq-visual-title">Safe. Smooth. Reliable.</span>
                  <span className="enq-visual-sub">Installation • AMC • Modernization across Tamil Nadu</span>
                </figcaption>
              </figure>

              <div className="enq-direct">
                <a className="enq-direct-item" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  <span className="enq-direct-label">WhatsApp Desk</span>
                  <span className="enq-direct-value">{WHATSAPP_DISPLAY}</span>
                </a>
                <a className="enq-direct-item" href="tel:+919884849091">
                  <span className="enq-direct-label">Call Direct</span>
                  <span className="enq-direct-value">{WHATSAPP_DISPLAY}</span>
                </a>
                <a className="enq-direct-item" href="mailto:elevatorshine@gmail.com">
                  <span className="enq-direct-label">Email</span>
                  <span className="enq-direct-value">elevatorshine@gmail.com</span>
                </a>
              </div>
            </aside>

            <div className="enq-form-card">
              <div className="enq-form-header">
                <span className="enq-form-pill">Instant WhatsApp Connect</span>
                <h2 className="enq-form-title">Send Your Lift Enquiry</h2>
                <p className="enq-form-subtitle">
                  Fill in your details. Submitting opens WhatsApp with your
                  enquiry ready to send to our technical desk
                  (<strong>{WHATSAPP_DISPLAY}</strong>).
                </p>
              </div>

              <form className="enq-form" onSubmit={handleWhatsAppSubmit} noValidate>
                <div className="enq-row-2">
                  <div className="enq-field">
                    <label htmlFor="fullName">Full Name <span className="enq-req">*</span></label>
                    <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="Enter your name" value={formData.fullName} onChange={handleChange} className={errors.fullName ? "has-error" : ""} />
                    {errors.fullName && <span className="enq-field-error">{errors.fullName}</span>}
                  </div>
                  <div className="enq-field">
                    <label htmlFor="phone">Mobile / WhatsApp Number <span className="enq-req">*</span></label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98XXX XXXXX" value={formData.phone} onChange={handleChange} className={errors.phone ? "has-error" : ""} />
                    {errors.phone && <span className="enq-field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="enq-row-2">
                  <div className="enq-field">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} className={errors.email ? "has-error" : ""} />
                    {errors.email && <span className="enq-field-error">{errors.email}</span>}
                  </div>
                  <div className="enq-field">
                    <label htmlFor="city">City / Site Location <span className="enq-req">*</span></label>
                    <input id="city" name="city" type="text" placeholder="e.g., Chennai, Trichy" value={formData.city} onChange={handleChange} className={errors.city ? "has-error" : ""} />
                    {errors.city && <span className="enq-field-error">{errors.city}</span>}
                  </div>
                </div>

                {renderChipGroup("serviceTypes", serviceOptions, "Service Required")}
                {renderChipGroup("liftTypes", liftTypeOptions, "Lift Type")}

                <div className="enq-field">
                  <label htmlFor="floors">Building Type / Number of Floors (Optional)</label>
                  <input id="floors" name="floors" type="text" placeholder="e.g., G+4 Residential / Commercial Building" value={formData.floors} onChange={handleChange} />
                </div>

                <div className="enq-field">
                  <label htmlFor="message">Project / Service Requirements <span className="enq-req">*</span></label>
                  <textarea id="message" name="message" rows="4" placeholder="Tell us about shaft availability, capacity, AMC requirement, or modernization needs..." value={formData.message} onChange={handleChange} className={errors.message ? "has-error" : ""}></textarea>
                  {errors.message && <span className="enq-field-error">{errors.message}</span>}
                </div>

                {submittedNotice && <div className="enq-success" role="status">{submittedNotice}</div>}

                <div className="enq-actions">
                  <button type="submit" className="enq-submit-btn">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.87-9.91 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                    </svg>
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                  <button type="button" className="enq-reset-btn" onClick={handleReset}>Clear Form</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- VIDEO TESTIMONIALS (REELS) ---------------- */}
      <section className="enq-reels-section" id="video-testimonials">
        <div className="enq-container">
          <div className="enq-reels-head">
            <span className="enq-section-tag">Video Testimonials</span>
            <h2 className="enq-section-heading">Hear It Directly From Our Customers</h2>
            <p className="enq-section-lead">
              Short video stories from homes, apartments and commercial buildings
              that trust Nushine Elevators for installation and service.
            </p>
          </div>

          <div className="enq-reels-track">
            {reels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GOOGLE REVIEWS (GMB STYLE) ---------------- */}
      <section className="enq-reviews-section" id="reviews">
        <div className="enq-container">
          <div className="enq-reviews-head">
            <div className="enq-gmb-summary">
              <span className="enq-gmb-summary-logo"><GoogleLogo size={36} /></span>
              <div className="enq-gmb-summary-text">
                <span className="enq-gmb-summary-title">Nushine Elevators</span>
                <span className="enq-gmb-summary-line">
                  <strong>{GMB_RATING}</strong>
                  <Stars count={5} size={18} />
                  <span className="enq-gmb-summary-count">{GMB_REVIEW_COUNT}</span>
                </span>
              </div>
              <a className="enq-gmb-write" href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
                Write a review
              </a>
            </div>

            <div className="enq-reviews-titles">
              <span className="enq-section-tag">Google Reviews</span>
              <h2 className="enq-section-heading">What People Say About Us on Google</h2>
            </div>
          </div>

          <div className="enq-reviews-grid">
            {reviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>

          
        </div>
      </section>

      {/* Mobile quick WhatsApp button */}
      <a
        className="enq-fab"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.87-9.91 9.87z" />
        </svg>
      </a>
    </main>
  );
};

export default Enquiry;