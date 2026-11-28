
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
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
  Zap,
  Users,
  BadgeCheck,
  Play,
  X,
  ChevronRight,
  PhoneCall,
  ClipboardCheck,
  Target,
  Sparkles,
  Gauge,
  HardHat,
} from "lucide-react";
import "./Home.css";

const HERO_SLIDES = [
  {
    eyebrow: "ENGINEERING EXCELLENCE SINCE 2014",
    title: "Elevating Your World with Safety, Quality & Innovation",
    description:
      "Your Trusted Elevator Installation, Maintenance & Modernization Experts in Chennai.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=85",
    primary: "Explore Our Services",
    secondary: "Get a Free Consultation",
  },
  {
    eyebrow: "SMART ELEVATOR SOLUTIONS",
    title: "Moving People. Building Trust. Elevating Standards.",
    description:
      "Advanced and customized elevator solutions designed for residential, commercial, healthcare and industrial buildings.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=2000&q=85",
    primary: "Discover Our Solutions",
    secondary: "Talk to Our Experts",
  },
  {
    eyebrow: "RELIABLE SUPPORT. LASTING PERFORMANCE.",
    title: "Your Building Deserves a Better Lift Experience.",
    description:
      "From new installations to preventive maintenance and modernization, we keep your vertical transportation running smoothly.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=2000&q=85",
    primary: "View Our Projects",
    secondary: "Request a Consultation",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Lift Installation & Assembly",
    description:
      "Professional elevator assembly and installation with precision engineering and safety-focused execution.",
    icon: Settings,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80",
  },
  {
    number: "02",
    title: "Annual Maintenance Contract (AMC)",
    description:
      "Preventive maintenance and regular inspections to keep your elevators operating safely and efficiently.",
    icon: ClipboardCheck,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=80",
  },
  {
    number: "03",
    title: "Lift Modernization",
    description:
      "Upgrade existing elevators with advanced technology, improved performance and enhanced safety features.",
    icon: Cog,
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&q=80",
  },
  {
    number: "04",
    title: "Customized Elevator Solutions",
    description:
      "Tailor-made elevator designs to suit building structures, space requirements and customer preferences.",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80",
  },
  {
    number: "05",
    title: "On-Call Elevator Services",
    description:
      "Prompt technical assistance for unexpected elevator issues and operational requirements.",
    icon: Wrench,
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700&q=80",
  },
  {
    number: "06",
    title: "Other Brand Lift Servicing",
    description:
      "Professional maintenance and technical support for elevators installed by other manufacturers.",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=700&q=80",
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

const LOCATIONS = [
  "Chennai",
  "Trichy",
  "Madurai",
  "Coimbatore",
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoVisible, setVideoVisible] = useState(true);
  const heroTimer = useRef(null);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  useEffect(() => {
    heroTimer.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(heroTimer.current);
  }, []);

  const pauseSlider = () => clearInterval(heroTimer.current);

  const resumeSlider = () => {
    clearInterval(heroTimer.current);

    heroTimer.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="shine-home">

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

        <div className="shine-container shine-hero-container">
          <div className="shine-hero-content" key={activeSlide}>
            <span className="shine-eyebrow shine-hero-eyebrow">
              <span className="shine-eyebrow-line" />
              {HERO_SLIDES[activeSlide].eyebrow}
            </span>

            <h1>{HERO_SLIDES[activeSlide].title}</h1>

            <p>{HERO_SLIDES[activeSlide].description}</p>

            <div className="shine-hero-actions">
              <button
                className="shine-btn shine-btn-primary"
                onClick={() => scrollTo("shine-services")}
              >
                {HERO_SLIDES[activeSlide].primary}
                <ArrowRight size={19} />
              </button>

              <button
                className="shine-btn shine-btn-outline"
                onClick={() => scrollTo("shine-contact")}
              >
                {HERO_SLIDES[activeSlide].secondary}
                <ArrowUpRight size={19} />
              </button>
            </div>

            <div className="shine-hero-trust">
              <div className="shine-trust-icon">
                <ShieldCheck size={23} />
              </div>
              <div>
                <strong>Safety. Reliability. Excellence.</strong>
                <span>Elevator solutions you can trust.</span>
              </div>
            </div>
          </div>

          <div className="shine-hero-navigation">
            <div className="shine-slide-count">
              <strong>0{activeSlide + 1}</strong>
              <span>/ 0{HERO_SLIDES.length}</span>
            </div>

            <button
              className="shine-slider-btn"
              onClick={previousSlide}
              aria-label="Previous slide"
            >
              <ArrowLeft size={21} />
            </button>

            <button
              className="shine-slider-btn"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ArrowRight size={21} />
            </button>
          </div>
        </div>

        <div className="shine-hero-bottom">
          <span>ENGINEERED FOR EVERY ELEVATION</span>
          <span>CHENNAI · TAMIL NADU · INDIA</span>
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
                alt="Modern architectural building representing Shine Elevators"
                loading="lazy"
              />
            </div>

            <div className="shine-about-small-image">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
                alt="Modern commercial building elevator application"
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
              ABOUT SHINE ELEVATORS
            </span>

            <h2>
              Moving People.
              <span> Building Trust.</span>
              <br />
              Elevating Standards.
            </h2>

            <p>
              Shine Elevators is a Chennai-based elevator solutions company
              committed to delivering excellence in lift installation,
              maintenance, modernization and customized elevator systems.
            </p>

            <p>
              Founded in 2014 by Mr. Senthil Kumar, with more than 22 years
              of relevant industry experience, we have grown into a trusted
              elevator service provider across Tamil Nadu and beyond.
            </p>

            <p>
              Our experienced technical team ensures every project meets
              high standards of safety, performance and reliability.
              Whether it is a residential home, commercial complex,
              hospital or industrial facility, we provide elevator
              solutions designed around your requirements.
            </p>

            <div className="shine-about-points">
              <span>
                <CheckCircle2 /> Safety-focused engineering
              </span>
              <span>
                <CheckCircle2 /> Customized elevator solutions
              </span>
              <span>
                <CheckCircle2 /> Professional technical support
              </span>
            </div>

            <button
              className="shine-btn shine-btn-dark"
              onClick={() => scrollTo("shine-contact")}
            >
              Discover Our Story
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section
        className="shine-section shine-services"
        id="shine-services"
      >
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
              We offer comprehensive elevator services, combining
              engineering expertise, quality materials and dependable
              after-sales support to meet diverse vertical transportation
              requirements.
            </p>
          </div>

          <div className="shine-services-grid">
            {SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article className="shine-service-card" key={service.number}>
                  <div className="shine-service-image">
                    <img
                      src={service.image}
                      alt={service.title + " - Shine Elevators Chennai"}
                      loading="lazy"
                    />

                    <span className="shine-service-number">
                      {service.number}
                    </span>
                  </div>

                  <div className="shine-service-body">
                    <div className="shine-service-icon">
                      <Icon size={24} />
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <button
                      className="shine-service-link"
                      onClick={() => scrollTo("shine-contact")}
                    >
                      Enquire Now
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="shine-services-bottom">
            <button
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

      <section className="shine-section shine-why">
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
              We believe that an elevator is more than a transportation
              system. It is an essential part of your building's safety,
              accessibility and everyday convenience.
            </p>

            <div className="shine-why-image">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000&q=85"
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
              Every milestone represents our dedication to quality,
              safety and long-term customer relationships.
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

      <section className="shine-section shine-lifts" id="shine-lifts">
        <div className="shine-container shine-lifts-grid">

          <div className="shine-lifts-content">
            <span className="shine-eyebrow">
              <span className="shine-eyebrow-line" />
              OUR LIFT SOLUTIONS
            </span>

            <h2>
              Elevator Solutions
              <span> Designed for Every Building</span>
            </h2>

            <p>
              From compact residential elevators to high-capacity
              commercial and industrial lifts, we provide solutions
              for different building types and operational requirements.
            </p>

            <div className="shine-lift-types">
              {LIFT_TYPES.map((lift) => {
                const Icon = lift.icon;

                return (
                  <div className="shine-lift-type" key={lift.name}>
                    <div className="shine-lift-icon">
                      <Icon size={21} />
                    </div>

                    <span>{lift.name}</span>

                    <ChevronRight size={16} />
                  </div>
                );
              })}
            </div>

            <button
              className="shine-btn shine-btn-dark"
              onClick={() => scrollTo("shine-contact")}
            >
              Explore Lift Types
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="shine-lifts-visual">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1100&q=85"
              alt="Premium modern building architecture for customized elevator solutions"
              loading="lazy"
            />

            <div className="shine-lifts-visual-overlay">
              <span>ENGINEERED AROUND YOUR NEEDS</span>
              <h3>Designed for Every Building. Built for Every Journey.</h3>
            </div>

            <div className="shine-lifts-floating-icon">
              <MoveUp size={32} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRESENCE SECTION ================= */}

      <section className="shine-section shine-presence">
        <div className="shine-container">

          <div className="shine-presence-grid">
            <div className="shine-presence-content">
              <span className="shine-eyebrow shine-eyebrow-light">
                <span className="shine-eyebrow-line" />
                OUR PRESENCE
              </span>

              <h2>
                Expanding Our Reach.
                <span> Elevating More Destinations.</span>
              </h2>

              <p>
                With a growing service network across Tamil Nadu,
                Shine Elevators continues to strengthen its presence
                through reliable installation, maintenance and
                customer support.
              </p>

              <p>
                From Chennai to Trichy, Madurai, Coimbatore and other
                major locations, we are committed to delivering quality
                elevator solutions wherever our customers need us.
              </p>

              <div className="shine-location-list">
                {LOCATIONS.map((location) => (
                  <span key={location}>
                    <CheckCircle2 size={17} />
                    {location}
                  </span>
                ))}
              </div>
            </div>

            <div className="shine-presence-visual">
              <img
                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1100&q=85"
                alt="Modern city architecture representing Shine Elevators service locations"
                loading="lazy"
              />

              <div className="shine-presence-card">
                <Building2 size={29} />
                <div>
                  <strong>Across Tamil Nadu</strong>
                  <span>Growing service network and support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section
        className="shine-section shine-cta"
        id="shine-contact"
      >
        <div className="shine-container">
          <div className="shine-cta-box">

            <div className="shine-cta-decoration shine-cta-decoration-one" />
            <div className="shine-cta-decoration shine-cta-decoration-two" />

            <div className="shine-cta-content">
              <span className="shine-eyebrow shine-eyebrow-light">
                <span className="shine-eyebrow-line" />
                LET'S BUILD SOMETHING BETTER
              </span>

              <h2>
                Looking for a Reliable
                <span> Elevator Partner?</span>
              </h2>

              <p>
                Whether you are planning a new elevator installation,
                upgrading an existing lift or looking for dependable
                maintenance support, Shine Elevators is ready to help.
              </p>

              <div className="shine-cta-actions">
                <button
                  className="shine-btn shine-btn-white"
                  onClick={() => {
                    window.location.href =
                      "https://wa.me/919962215558?text=" +
                      encodeURIComponent(
                        "Hello Shine Elevators, I would like to request a free elevator consultation."
                      );
                  }}
                >
                  Request a Free Consultation
                  <ArrowRight size={19} />
                </button>

                <a
                  href="tel:+919962215558"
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

      {/* ================= FLOATING VIDEO REEL ================= */}

      {videoVisible && (
        <div className="shine-video-reel">
          <div className="shine-reel-header">
            <span>
              <span className="shine-reel-live" />
              SHINE ELEVATORS
            </span>

            <button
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
            poster="/images/shine-reel-poster.jpg"
          >
            <source
              src="/videos/shine-elevators-reel.mp4"
              type="video/mp4"
            />
            Your browser does not support video playback.
          </video>

          <div className="shine-reel-caption">
            <Play size={13} fill="currentColor" />
            <span>Discover Shine Elevators</span>
          </div>
        </div>
      )}

    </main>
  );
};

export default Home;
