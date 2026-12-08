import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Wrench,
  Settings,
  Building2,
  Star,
  CheckCircle2,
  Clock,
  Headphones,
  Home as HomeIcon,
  HeartPulse,
  Factory,
  Package,
  Car,
  Wind,
  MoveUp,
  Cog,
  Users,
  BadgeCheck,
  Play,
  X,
  ChevronRight,
  PhoneCall,
  ClipboardCheck,
  Sparkles,
  Gauge,
  Mail,
  Menu,
} from "lucide-react";
import LiftSolutions from "../components/LiftSolutions";
import "./Home.css";

const HERO_SLIDES = [
  {
    eyebrow: "ENGINEERING EXCELLENCE SINCE 2014",
    title: "Elevating Your World with Safety, Quality & Innovation",
    description:
      "Your Trusted Elevator Installation, Maintenance & Modernization Experts in Chennai.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=85",
    ctaText: "Discover Our Solutions",
    targetId: "shine-services",
  },
  {
    eyebrow: "SMART ELEVATOR SOLUTIONS",
    title: "Moving People. Building Trust. Elevating Standards.",
    description:
      "Advanced and customized elevator solutions designed for residential, commercial, healthcare and industrial buildings.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=2000&q=85",
    ctaText: "Request a Consultation",
    targetId: "shine-contact",
  },
  {
    eyebrow: "RELIABLE SUPPORT. LASTING PERFORMANCE.",
    title: "Your Building Deserves a Better Lift Experience.",
    description:
      "From new installations to preventive maintenance and modernization, we keep your vertical transportation running smoothly.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=2000&q=85",
    ctaText: "Talk to Our Experts",
    targetId: "shine-contact",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Lift Installation & Assembly",
    category: "NEW ELEVATOR ENGINEERING",
    description:
      "Professional elevator assembly and installation with precision engineering and safety-focused execution.",
    icon: Settings,
    image:
      "https://images.pexels.com/photos/16383996/pexels-photo-16383996.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/38816564/pexels-photo-38816564.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "End-to-end vertical mobility installation engineered for structural precision, whisper-quiet travel, and statutory safety compliance.",
    detailedOverview:
      "Nushine Elevators Private Limited handles the complete lifecycle of new elevator installation—from initial hoistway inspection and civil drawing verification to guide-rail alignment, traction/hydraulic assembly, and final load commissioning. Every lift is fitted with Automatic Rescue Devices (ARD), infrared door curtains, and precision VVVF drives before handover.",
    highlights: [
      "Detailed site survey, shaft alignment & civil layout guidance",
      "Precision guide rail, cabin, counterweight & traction machine assembly",
      "Mandatory ARD (Automatic Rescue Device) & multi-beam door safety sensors",
      "Multi-stage quality inspection during mechanical & electrical erection",
      "Full load testing, speed calibration & statutory safety documentation",
      "Live safety & operational demonstration prior to client handover",
    ],
    idealFor: "Residential Apartments · Villas · Commercial Towers · Hospitals",
    turnaround: "Structured milestone execution with 98% on-time project handover",
  },
  {
    number: "02",
    title: "Annual Maintenance Contract (AMC)",
    category: "PREVENTIVE CARE & UPTIME",
    description:
      "Preventive maintenance and regular inspections to keep your elevators operating safely and efficiently.",
    icon: ClipboardCheck,
    image:
      "https://images.pexels.com/photos/39174676/pexels-photo-39174676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/40812880/pexels-photo-40812880.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "Proactive scheduled servicing programs designed to maximize lift lifespan, passenger safety, and uninterrupted daily operation.",
    detailedOverview:
      "With over 350+ active AMC projects across Chennai and Tamil Nadu, our preventive maintenance programs detect wear before it causes downtime. We offer both Comprehensive and Non-Comprehensive AMC plans tailored to your building's traffic volume, covering mechanical lubrication, wire-rope tensioning, brake testing, and controller diagnostics.",
    highlights: [
      "Scheduled monthly preventive inspections & digital service logs",
      "Comprehensive & Non-Comprehensive AMC options for every budget",
      "Wire rope, sheave groove, brake liner & safety gear calibration",
      "ARD battery health checks & emergency alarm system verification",
      "Priority 24/7 breakdown support with rapid technician dispatch",
      "Genuine quality-assured spare parts & transparent service reports",
    ],
    idealFor: "Housing Societies · IT Parks · Healthcare Centers · Hotels",
    turnaround: "24/7 dedicated helpline & scheduled monthly preventive checkups",
  },
  {
    number: "03",
    title: "Lift Modernization",
    category: "TECHNOLOGY & CABIN UPGRADES",
    description:
      "Upgrade existing elevators with advanced technology, improved performance and enhanced safety features.",
    icon: Cog,
    image:
      "https://images.pexels.com/photos/39338451/pexels-photo-39338451.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/26729563/pexels-photo-26729563.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "Transform aging, high-maintenance elevators into energy-efficient, smooth, and contemporary vertical transport systems.",
    detailedOverview:
      "If your building's elevator experiences frequent breakdowns, jerky floor leveling, outdated manual doors, or worn cabin interiors, full replacement isn't always necessary. Our Lift Modernization service upgrades critical microprocessor controllers, VVVF drives, door operators, and cabin aesthetics—boosting safety, ride comfort, and property value with minimal civil disruption.",
    highlights: [
      "Microprocessor controller & closed-loop VVVF drive retrofitting",
      "Smooth floor-leveling accuracy & whisper-quiet acceleration",
      "Manual-to-automatic door conversion with full-height light curtains",
      "Contemporary SS hairline, gold, designer laminate & LED cabin interiors",
      "Touch/Braille COP & LOP panels with voice announcement & floor displays",
      "Improved energy efficiency & compliance with modern safety standards",
    ],
    idealFor: "Aging Residential Complexes · Commercial Buildings · Institutions",
    turnaround: "Phased upgrade schedule engineered to minimize building downtime",
  },
  {
    number: "04",
    title: "Customized Elevator Solutions",
    category: "BESPOKE ARCHITECTURAL LIFTS",
    description:
      "Tailor-made elevator designs to suit building structures, space requirements and customer preferences.",
    icon: Building2,
    image:
      "https://images.pexels.com/photos/9959382/pexels-photo-9959382.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/28347479/pexels-photo-28347479.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "Custom-engineered cabins, shaft configurations, and luxury finishes crafted around unique architectural constraints.",
    detailedOverview:
      "Every building presents distinct spatial and aesthetic requirements. Whether you are retrofitting a compact home lift into an existing bungalow stairwell, designing a panoramic glass capsule elevator for a showroom atrium, or engineering a heavy-duty industrial freight lift, our design team customizes dimensions, drive systems, and finishes to fit seamlessly.",
    highlights: [
      "Space-saving Machine Room-Less (MRL), hydraulic & low-pit configurations",
      "Custom cabin dimensions engineered for non-standard or retrofit shafts",
      "Panoramic glass, brushed stainless steel, wood-grain & luxury finishes",
      "Specialized hospital stretcher, dumbwaiter, goods & car parking lifts",
      "3D layout planning & structural load coordination with your architects",
      "Smooth, low-noise operation ideal for private residences & luxury villas",
    ],
    idealFor: "Luxury Villas · Duplex Homes · Showrooms · Specialized Facilities",
    turnaround: "Custom engineering drawings & tailored fabrication per site specs",
  },
  {
    number: "05",
    title: "On-Call Elevator Services",
    category: "RAPID TECHNICAL RESPONSE",
    description:
      "Prompt technical assistance for unexpected elevator issues and operational requirements.",
    icon: Wrench,
    image:
      "https://images.pexels.com/photos/10871929/pexels-photo-10871929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/14319099/pexels-photo-14319099.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "Immediate callback support and skilled field troubleshooting whenever unexpected elevator faults occur.",
    detailedOverview:
      "Unexpected elevator stoppages demand swift, competent intervention. Our On-Call Elevator Services team provides rapid diagnostic and repair support across Chennai and key Tamil Nadu hubs—even for buildings without an existing contract. Our technicians arrive equipped with diagnostic tools and critical spares to restore safe operation quickly.",
    highlights: [
      "24/7 customer support desk with immediate callback assurance",
      "Rapid fault diagnosis for controller, inverter, sensor & door issues",
      "Safe emergency troubleshooting, leveling correction & brake inspection",
      "Replacement of worn push buttons, relays, contactors & door rollers",
      "Comprehensive post-repair safety check before returning lift to service",
      "Clear root-cause assessment & transparent repair quotation",
    ],
    idealFor: "Apartments · Offices · Clinics · Retail Spaces Needing Urgent Care",
    turnaround: "Immediate telephone callback & priority field technician dispatch",
  },
  {
    number: "06",
    title: "Other Brand Lift Servicing",
    category: "MULTI-BRAND TECHNICAL EXPERTISE",
    description:
      "Professional maintenance and technical support for elevators installed by other manufacturers.",
    icon: ShieldCheck,
    image:
      "https://images.pexels.com/photos/27928761/pexels-photo-27928761.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    secondaryImage:
      "https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    popupSubtitle:
      "Dependable, cost-effective maintenance, spare parts support, and troubleshooting for multi-brand elevator systems.",
    detailedOverview:
      "Facing highOEM maintenance costs, delayed spare parts, or unresponsive after-sales support from your original lift vendor? Nushine Elevators' seasoned engineers bring 22+ years of hands-on expertise servicing a wide spectrum of domestic and imported elevator brands—ensuring seamless transition, reliable spares sourcing, and uncompromised safety.",
    highlights: [
      "Complete technical audit & health assessment during AMC onboarding",
      "Multi-brand controller, traction machine, hydraulic & door system expertise",
      "Reliable sourcing of compatible, quality-tested OEM-grade components",
      "Significant reduction in recurring breakdown times & maintenance overhead",
      "Safety circuit verification, ARD testing & ride-quality optimization",
      "Dedicated local account support across Chennai, Trichy, Madurai & Coimbatore",
    ],
    idealFor: "Buildings Transitioning from OEMs or Third-Party Lift Vendors",
    turnaround: "Zero-hassle technical audit & smooth maintenance handover",
  },
];

const ADVANTAGES = [
  {
    icon: Award,
    title: "22+ Years of Industry Experience",
  },
  {
    icon: Building2,
    title: "500+ Successful Installations",
  },
  {
    icon: Users,
    title: "Experienced Technical Professionals",
  },
  {
    icon: BadgeCheck,
    title: "Quality-Assured Materials and Components",
  },
  {
    icon: ShieldCheck,
    title: "ARD Installed in All Lifts",
  },
  {
    icon: Settings,
    title: "Customized Designs and Engineering Solutions",
  },
  {
    icon: ClipboardCheck,
    title: "Quality Inspection During Installation and Testing",
  },
  {
    icon: CheckCircle2,
    title: "Live Demonstration Before Project Handover",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support and Immediate Callback Service",
  },
];

const ACHIEVEMENTS = [
  { number: "22+", label: "Years of Industry Experience", icon: Award },
  { number: "500+", label: "Successful Installations", icon: Building2 },
  { number: "350+", label: "AMC Projects", icon: Settings },
  { number: "98%", label: "On-Time Delivery", icon: Clock },
  { number: "100%", label: "Customer Satisfaction Commitment", icon: Star },
];

const LIFT_TYPES = [
  { name: "Home Lifts", icon: HomeIcon },
  { name: "Hospital Lifts", icon: HeartPulse },
  { name: "Stretcher Lifts", icon: MoveUp },
  { name: "Capsule Lifts", icon: Sparkles },
  { name: "Hydraulic Lifts", icon: Gauge },
  { name: "Dumbwaiter Lifts", icon: Package },
  { name: "Industrial Lifts", icon: Factory },
  { name: "Vacuum Lifts", icon: Wind },
  { name: "Goods Lifts", icon: Cog },
  { name: "Car Parking Lifts", icon: Car },
];

const LOCATIONS = ["Chennai", "Trichy", "Madurai", "Coimbatore"];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoVisible, setVideoVisible] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showInternalHeader, setShowInternalHeader] = useState(true);
  const [heroTopPadding, setHeroTopPadding] = useState(160);

  const heroTimer = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    heroTimer.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(heroTimer.current);
  }, []);

  // Measure existing navbar height dynamically so H1 never touches or overlaps it
  useEffect(() => {
    const externalHeader = document.querySelector(
      "header:not(.shine-site-header), nav:not(.shine-main-nav)"
    );
    if (externalHeader) {
      setShowInternalHeader(false);
    }

    const measureNavbarAndAdjustSpacing = () => {
      const targetNav =
        document.querySelector(
          "header:not(.shine-site-header), nav:not(.shine-main-nav)"
        ) || headerRef.current;

      if (targetNav) {
        const rect = targetNav.getBoundingClientRect();
        const navHeight = Math.ceil(rect.height);
        const computedPos = window.getComputedStyle(targetNav).position;
        const isOverlayNav =
          computedPos === "fixed" || computedPos === "absolute";

        if (isOverlayNav) {
          setHeroTopPadding(navHeight + 56);
        } else {
          setHeroTopPadding(Math.max(64, Math.round(navHeight * 0.65)));
        }
      } else {
        setHeroTopPadding(88);
      }
    };

    measureNavbarAndAdjustSpacing();
    window.addEventListener("resize", measureNavbarAndAdjustSpacing);

    let resizeObserver;
    const observedElement =
      document.querySelector(
        "header:not(.shine-site-header), nav:not(.shine-main-nav)"
      ) || headerRef.current;

    if (observedElement && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(measureNavbarAndAdjustSpacing);
      resizeObserver.observe(observedElement);
    }

    return () => {
      window.removeEventListener("resize", measureNavbarAndAdjustSpacing);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [showInternalHeader, mobileMenuOpen]);

  // Lock body scroll and support Escape key when a service popup is open
  useEffect(() => {
    if (!selectedService) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  const pauseSlider = () => clearInterval(heroTimer.current);
  const resumeSlider = () => {
    clearInterval(heroTimer.current);
    heroTimer.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleEnquireService = (serviceTitle) => {
    setSelectedService(null);
    window.open(
      "https://wa.me/919962216665?text=" +
        encodeURIComponent(
          `Hello Nushine Elevators, I would like to enquire about ${serviceTitle}.`
        ),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const activeServiceIndex = selectedService
    ? SERVICES.findIndex((s) => s.number === selectedService.number)
    : -1;

  return (
    <main className="shine-home" id="shine-top">
      {/* ================= TOP UTILITY BAR & NAVBAR ================= */}
      {showInternalHeader && (
        <header className="shine-site-header" ref={headerRef}>
          <div className="shine-topbar">
            <div className="shine-container shine-topbar-inner">
              <span className="shine-topbar-tagline">
                Nushine Elevators Private Limited · Engineering Excellence Since 2014
              </span>
              <div className="shine-topbar-contacts">
                <a
                  href="mailto:admin@nushineelevators.com"
                  className="shine-topbar-link"
                >
                  <Mail size={14} />
                  <span>admin@nushineelevators.com</span>
                </a>
                <span className="shine-topbar-divider" aria-hidden="true" />
                <a href="tel:+919962216665" className="shine-topbar-link">
                  <PhoneCall size={14} />
                  <span>9962216665</span>
                </a>
              </div>
            </div>
          </div>

          <nav className="shine-main-nav" aria-label="Main navigation">
            <div className="shine-container shine-nav-inner">
              <a
                href="#shine-top"
                className="shine-brand"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("shine-top");
                }}
              >
                <span className="shine-brand-mark">
                  <MoveUp size={20} />
                </span>
                <span className="shine-brand-text">
                  <strong>NUSHINE ELEVATORS</strong>
                  <small>PRIVATE LIMITED</small>
                </span>
              </a>

              <div
                className={`shine-nav-links ${
                  mobileMenuOpen ? "open" : ""
                }`}
              >
                <button type="button" onClick={() => scrollTo("shine-top")}>
                  Home
                </button>
                <button type="button" onClick={() => scrollTo("shine-about")}>
                  About Nushine Elevators
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("shine-services")}
                >
                  Services
                </button>
                <button type="button" onClick={() => scrollTo("shine-lifts")}>
                  Lift Solutions
                </button>
                <button type="button" onClick={() => scrollTo("shine-contact")}>
                  Contact
                </button>
                <button
                  type="button"
                  className="shine-btn shine-btn-primary shine-nav-cta-mobile"
                  onClick={() => scrollTo("shine-contact")}
                >
                  Enquire Now
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="shine-nav-actions">
                <button
                  type="button"
                  className="shine-btn shine-btn-primary shine-nav-cta"
                  onClick={() => scrollTo("shine-contact")}
                >
                  Enquire Now
                  <ArrowUpRight size={16} />
                </button>
                <button
                  type="button"
                  className="shine-mobile-toggle"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>
          </nav>
        </header>
      )}

      {/* ================= HERO SLIDER ================= */}
      <section
        className="shine-hero"
        onMouseEnter={pauseSlider}
        onMouseLeave={resumeSlider}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.title}
            className={`shine-hero-slide ${
              activeSlide === index ? "active" : ""
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={activeSlide !== index}
          />
        ))}
        <div className="shine-hero-overlay" />
        <div
          className="shine-container shine-hero-container"
          style={{ paddingTop: `${heroTopPadding}px` }}
        >
          <div className="shine-hero-content" key={activeSlide}>
            <span className="shine-eyebrow shine-hero-eyebrow">
              {HERO_SLIDES[activeSlide].eyebrow}
            </span>
            <h1>{HERO_SLIDES[activeSlide].title}</h1>
            <p>{HERO_SLIDES[activeSlide].description}</p>
            <div className="shine-hero-actions">
              <button
                type="button"
                className="shine-btn shine-btn-primary"
                onClick={() => scrollTo(HERO_SLIDES[activeSlide].targetId)}
              >
                {HERO_SLIDES[activeSlide].ctaText}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        
      </section>

      {/* ================= EXPERIENCE STRIP ================= */}
      <section className="shine-stats-strip">
        <div className="shine-container shine-stats-grid">
          <div className="shine-stat-item">
            <Award />
            <div>
              <strong>22+ Years</strong>
              <span>Industry Experience</span>
            </div>
          </div>
          <div className="shine-stat-item">
            <Building2 />
            <div>
              <strong>500+</strong>
              <span>Successful Installations</span>
            </div>
          </div>
          <div className="shine-stat-item">
            <Settings />
            <div>
              <strong>350+</strong>
              <span>AMC Projects</span>
            </div>
          </div>
          <div className="shine-stat-item">
            <Headphones />
            <div>
              <strong>24/7</strong>
              <span>Service Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="shine-section shine-about" id="shine-about">
        <div className="shine-container shine-about-grid">
          <div className="shine-about-visual">
            <div className="shine-about-main-image">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85"
                alt="About Nushine Elevators - Modern architectural building"
                loading="lazy"
              />
            </div>
            <div className="shine-about-small-image">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
                alt="Modern commercial building elevator application by Nushine Elevators"
                loading="lazy"
              />
            </div>
            <div className="shine-about-experience">
              <strong>22+</strong>
              <span>Years of Industry Experience</span>
            </div>
            <div className="shine-about-image-label">
              <ShieldCheck size={20} />
              <span>Built on Trust & Engineering Excellence</span>
            </div>
          </div>

          <div className="shine-about-content">
            <span className="shine-eyebrow">
              <span className="shine-eyebrow-line" />
              ABOUT NUSHINE ELEVATORS
            </span>
            <h2>
              The Next Chapter of
              <span> Shine Elevator</span>
            </h2>
            <p>
              Nushine Elevators Private Limited marks the evolution of Shine
              Elevator, founded in Chennai in 2014 by Mr. Senthil Kumar with
              over two decades of elevator industry experience. Driven by
              growing client trust, expanding field operations, and a commitment
              to higher engineering benchmarks, we have transitioned from our
              proprietary roots into a full-scale private limited enterprise.
            </p>
            <p>
              While our corporate identity has grown to embrace next-generation
              technology and structured project governance, our core promise
              remains unchanged: delivering safe, reliable, whisper-quiet
              vertical mobility backed by rapid site execution.
            </p>

            <button
              type="button"
              className="shine-btn shine-btn-dark shine-about-cta"
              onClick={() => scrollTo("shine-contact")}
            >
              Discover Our Story
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="shine-section shine-services" id="shine-services">
        <div className="shine-container">
          <div className="shine-section-heading shine-heading-center">
            <span className="shine-eyebrow">
              <span className="shine-eyebrow-line" />
              WHAT WE DO
              <span className="shine-eyebrow-line" />
            </span>
            <h2>
              Complete Elevator Solutions
              <span> Under One Roof</span>
            </h2>
            <p>
              We offer comprehensive elevator services, combining engineering
              expertise, quality materials and dependable after-sales support to
              meet diverse vertical transportation requirements. Click any
              service below to explore full details.
            </p>
          </div>

          <div className="shine-services-grid">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  className="shine-service-card shine-service-card-clickable"
                  key={service.number}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details about ${service.title}`}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedService(service);
                    }
                  }}
                >
                  <div className="shine-service-image">
                    <img
                      src={service.image}
                      alt={`${service.title} - Nushine Elevators Chennai`}
                      loading="lazy"
                    />
                    <span className="shine-service-number">
                      {service.number}
                    </span>
                    <span className="shine-service-hover-pill">
                      View Details
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div className="shine-service-body">
                    <div className="shine-service-icon">
                      <Icon size={24} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="shine-service-link">
                      Enquire Now
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="shine-services-bottom">
            <button
              type="button"
              className="shine-btn shine-btn-dark"
              onClick={() => scrollTo("shine-contact")}
            >
              View All Services
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="shine-section shine-why" id="shine-why">
        <div className="shine-container shine-why-grid">
          <div className="shine-why-content">
            <span className="shine-eyebrow shine-eyebrow-light">
              <span className="shine-eyebrow-line" />
              THE SHINE ADVANTAGE
            </span>
            <h2>
              The Right Partner
              <span> for Every Elevation</span>
            </h2>
            <p>
              We believe that an elevator is more than a transportation system.
              It is an essential part of your building&apos;s safety,
              accessibility and everyday convenience.
            </p>
            <div className="shine-why-image">
              <img
                src="https://images.pexels.com/photos/39174676/pexels-photo-39174676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Professional elevator engineering and technical team"
                loading="lazy"
              />
              <div className="shine-why-image-caption">
                <ShieldCheck size={24} />
                <div>
                  <strong>Safety Comes First</strong>
                  <span>Quality at every stage of the journey.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="shine-advantages">
            {ADVANTAGES.map((item, index) => {
              const Icon = item.icon;
              return (
                <div className="shine-advantage-item" key={item.title}>
                  <div className="shine-advantage-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <span className="shine-advantage-number">
                      0{index + 1}
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                  <CheckCircle2 className="shine-advantage-check" size={19} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section className="shine-section shine-achievements">
        <div className="shine-container">
          <div className="shine-section-heading shine-heading-center">
            <span className="shine-eyebrow">
              <span className="shine-eyebrow-line" />
              OUR ACHIEVEMENTS
              <span className="shine-eyebrow-line" />
            </span>
            <h2>
              Numbers That Reflect
              <span> Our Commitment</span>
            </h2>
            <p>
              Every milestone represents our dedication to quality, safety and
              long-term customer relationships.
            </p>
          </div>

          <div className="shine-achievement-grid">
            {ACHIEVEMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="shine-achievement-card" key={item.label}>
                  <div className="shine-achievement-icon">
                    <Icon size={26} />
                  </div>
                  <strong>{item.number}</strong>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LIFT SOLUTIONS ================= */}


              <LiftSolutions />





      

      {/* ================= PRESENCE SECTION ================= */}
      

      {/* ================= FINAL CTA ================= */}
      <section className="shine-section shine-cta" id="shine-contact">
        <div className="shine-container">
          <div className="shine-cta-box">
            <div className="shine-cta-decoration shine-cta-decoration-one" />
            <div className="shine-cta-decoration shine-cta-decoration-two" />
            <div className="shine-cta-content">
              <span className="shine-eyebrow shine-eyebrow-light">
                <span className="shine-eyebrow-line" />
                LET&apos;S BUILD SOMETHING BETTER
              </span>
              <h2>
                Looking for a Reliable
                <span> Elevator Partner?</span>
              </h2>
              <p>
                Whether you are planning a new elevator installation, upgrading
                an existing lift or looking for dependable maintenance support,
                Nushine Elevators is ready to help.
              </p>
              <div className="shine-cta-actions">
                <button
                  type="button"
                  className="shine-btn shine-btn-white"
                  onClick={() => {
                    window.location.href =
                      "https://wa.me/919962216665?text=" +
                      encodeURIComponent(
                        "Hello Nushine Elevators, I would like to request a free elevator consultation."
                      );
                  }}
                >
                  Request a Free Consultation
                  <ArrowRight size={19} />
                </button>
                <a
                  href="tel:+919962216665"
                  className="shine-btn shine-btn-cta-outline"
                >
                  <PhoneCall size={19} />
                  Contact Our Experts
                </a>
              </div>
            </div>
            <div className="shine-cta-icon">
              <MoveUp size={100} strokeWidth={1.1} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICE DETAILS POPUP MODAL ================= */}
      {selectedService && (
        <div
          className="shine-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shine-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="shine-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="shine-modal-close"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details popup"
            >
              <X size={20} />
            </button>

            <div className="shine-modal-gallery">
              <div className="shine-modal-image-primary">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                />
                <span className="shine-modal-badge">
                  SERVICE {selectedService.number} · {selectedService.category}
                </span>
              </div>
              <div className="shine-modal-image-secondary">
                <img
                  src={selectedService.secondaryImage}
                  alt={`${selectedService.title} engineering showcase`}
                />
              </div>
            </div>

            <div className="shine-modal-body">
              <div className="shine-modal-title-row">
                <div className="shine-modal-icon">
                  {React.createElement(selectedService.icon, { size: 24 })}
                </div>
                <div>
                  <h3 id="shine-modal-title">{selectedService.title}</h3>
                  <p className="shine-modal-subtitle">
                    {selectedService.popupSubtitle}
                  </p>
                </div>
              </div>

              <p className="shine-modal-overview">
                {selectedService.detailedOverview}
              </p>

              <div className="shine-modal-highlights-box">
                <h4>Key Deliverables &amp; Engineering Scope</h4>
                <div className="shine-modal-highlights-grid">
                  {selectedService.highlights.map((point) => (
                    <div className="shine-modal-highlight-item" key={point}>
                      <CheckCircle2 size={17} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shine-modal-meta-strip">
                <div>
                  <strong>Ideal Applications</strong>
                  <span>{selectedService.idealFor}</span>
                </div>
                <div>
                  <strong>Service Commitment</strong>
                  <span>{selectedService.turnaround}</span>
                </div>
              </div>

              <div className="shine-modal-footer">
                <div className="shine-modal-cta-group">
                  <button
                    type="button"
                    className="shine-btn shine-btn-dark"
                    onClick={() => handleEnquireService(selectedService.title)}
                  >
                    Enquire Now
                    <ArrowUpRight size={17} />
                  </button>
                  <a
                    href="tel:+919962216665"
                    className="shine-btn shine-modal-call-btn"
                  >
                    <PhoneCall size={17} />
                    Call 9962216665
                  </a>
                </div>

                <div className="shine-modal-Service-switcher">
                  <button
                    type="button"
                    className="shine-modal-nav-link"
                    onClick={() => {
                      const prevIndex =
                        (activeServiceIndex - 1 + SERVICES.length) %
                        SERVICES.length;
                      setSelectedService(SERVICES[prevIndex]);
                    }}
                  >
                    ← Prev Service
                  </button>
                  <button
                    type="button"
                    className="shine-modal-nav-link"
                    onClick={() => {
                      const nextIndex =
                        (activeServiceIndex + 1) % SERVICES.length;
                      setSelectedService(SERVICES[nextIndex]);
                    }}
                  >
                    Next Service →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= FLOATING VIDEO REEL ================= */}
      {videoVisible && (
        <div className="shine-video-reel">
          <div className="shine-reel-header">
            <span>
              <span className="shine-reel-live" />
              NUSHINE ELEVATORS
            </span>
            <button
              type="button"
              onClick={() => setVideoVisible(false)}
              aria-label="Close video reel"
            >
              <X size={18} />
            </button>
          </div>
          <video
            className="shine-reel-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.pexels.com/photos/16383996/pexels-photo-16383996.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          >
            <source src="/videos/shine-elevators-reel.mp4" type="video/mp4" />
            <source
              src="https://videos.pexels.com/video-files/27966509/12275192_2160_3840_30fps.mp4"
              type="video/mp4"
            />
            Your browser does not support video playback.
          </video>
          <div className="shine-reel-caption">
            <Play size={13} fill="currentColor" />
            <span>Discover Nushine Elevators</span>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;
