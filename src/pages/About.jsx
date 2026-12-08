import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const DEFINES_US = [
  {
    num: "01",
    title: "Battle-Tested Chennai Heritage",
    desc: "Over a decade of on-site engineering expertise across hundreds of residential, commercial, and industrial hoistways in Tamil Nadu.",
    tag: "500+ Hoistways Engineered",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-5a3 3 0 0 1 6 0v5" />
        <path d="M9 10h.01M15 10h.01M9 13h.01M15 13h.01" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Statutory Rigor & Safety",
    desc: "Full compliance under the Tamil Nadu Lifts Act & Rules, CEIG safety approvals, comprehensive Workmen’s Compensation protocols, and ISO 9001:2015 certified standards.",
    tag: "CEIG • TN Lifts Act • ISO 9001:2015",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Dependable AMC Care",
    desc: "24/7 emergency response and proactive monthly maintenance delivered by certified technicians to ensure lifetime uptime.",
    tag: "24/7 Rapid Response • 350+ AMC",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
        <path d="M16.5 3.5L19 6M7.5 3.5L5 6" />
      </svg>
    ),
  },
];

const WHY_POINTS = [
  {
    t: "Proven Industry Experience",
    d: "More than 22 years of relevant industry expertise backed by a company established in 2014.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
        <path d="M10 9l1.2 1.2L13.5 8l1 1L11 12.5 9.5 11z" />
      </svg>
    ),
  },
  {
    t: "Complete Elevator Solutions",
    d: "From installation and assembly to modernization and AMC, we manage every stage of elevator service.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    t: "Safety-First Engineering",
    d: "We prioritize passenger safety through quality components, ARD installation and systematic testing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    t: "Trusted Material Partnerships",
    d: "We collaborate with established component suppliers to maintain product quality and performance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 12h8M12 8v8" />
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 9h17M3.5 15h17" />
      </svg>
    ),
  },
  {
    t: "Customized Designs",
    d: "Elevator solutions developed around your building structure, space and operational needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    t: "Professional Technical Team",
    d: "Skilled professionals focused on accurate installation, testing and maintenance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    t: "Reliable After-Sales Support",
    d: "Immediate callback assistance and dependable maintenance support for our customers.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0118 0v6" />
        <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z" />
      </svg>
    ),
  },
  {
    t: "Transparent Project Handover",
    d: "Quality checks, testing and live demonstrations before handing over completed installations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
  },
];

const MISSION_POINTS = [
  "Deliver high-quality elevator systems that meet diverse customer requirements.",
  "Provide excellent customer service through professional support.",
  "Ensure passenger safety through reliable products and quality components.",
  "Develop customized elevator solutions for every type of building.",
  "Maintain long-term customer relationships through consistent performance.",
];

export default function About() {
  const pageRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    document.title = "About Us | Nushine Elevators Pvt. Ltd. - Since 2014, Chennai & Trichy";
    window.scrollTo(0, 0);
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement("meta");
      m.name = "description";
      document.head.appendChild(m);
    }
    m.content =
      "Nushine Elevators Private Limited (formerly Shine Elevator) - 22+ years expertise, 500+ installations, 350+ AMC projects, ISO 9001:2015 & CEIG compliant vertical mobility in Chennai & Trichy.";
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? h.scrollTop / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const els = pageRef.current ? pageRef.current.querySelectorAll(".rv") : [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-on");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => io.observe(el));
    if (!("IntersectionObserver" in window)) els.forEach((el) => el.classList.add("rv-on"));

    const nums = pageRef.current ? pageRef.current.querySelectorAll(".ab-num") : [];
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          cio.unobserve(el);
          const target = parseFloat(el.dataset.target || "0");
          const dur = 1600;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target;
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );
    nums.forEach((n) => cio.observe(n));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      cio.disconnect();
    };
  }, []);

  return (
    <main ref={pageRef} className="ab-page">
      <div className="ab-progress">
        <span ref={barRef} className="ab-progress-bar" />
      </div>

      {/* ============ HERO - split editorial ============ */}
      <section className="ab-hero">
        <div className="ab-hero-bg" aria-hidden="true">
          <span className="ab-blob ab-blob-1" />
          <span className="ab-blob ab-blob-2" />
          <span className="ab-grid-bg" />
        </div>
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-left">
            <div className="ab-badge rv">
              <span className="ab-dot" />
              ISO 9001:2015 Certified • Est. 2014
            </div>
            <h1 className="ab-title rv">
              About <span>Nushine Elevators</span>
            </h1>
            <p className="ab-sub rv">Engineering Trust. Delivering Safety. Elevating Every Journey.</p>
            <p className="ab-desc rv">
              <strong>Nushine Elevators Private Limited</strong> (the corporate evolution of Shine Elevator,
              established in 2014 in Chennai) is founded by <strong>Mr. Senthil Kumar</strong> with more than{" "}
              <strong>22 years</strong> of elevator industry expertise—specializing in whisper-quiet installation,
              modernization, customized lifts, and proactive 24/7 AMC services.
            </p>
            <div className="ab-hero-btns rv">
              <Link to="/services" className="ab-btn ab-btn-gold">
                Explore Our Services →
              </Link>
              <Link to="/contact" className="ab-btn ab-btn-dark">
                Get in Touch
              </Link>
            </div>
            <div className="ab-founder rv">
              <div className="ab-avatar">SK</div>
              <div className="ab-founder-info">
                <strong>Mr. Senthil Kumar</strong>
                <small>Founder &amp; Managing Director • 22+ Years Expertise</small>
              </div>
              <span className="ab-founder-quote">“ We Never Compromise on Quality and Safety. ”</span>
            </div>
          </div>

          <div className="ab-hero-right rv">
            <div className="ab-photo-main">
              <img
                src="/images/about-1.jpg"
                alt="High-rise residential elevator projects by Nushine Elevators"
                loading="eager"
              />
              <span className="ab-photo-tag">✓ 500+ Installations Delivered</span>
            </div>
            <div className="ab-photo-small">
              <img src="/images/about-2.jpg" alt="Elevator technician precision work" loading="lazy" />
            </div>
            <div className="ab-exp-badge">
              <strong>22+</strong>
              <small>
                YEARS
                <br />
                EXPERIENCE
              </small>
            </div>
            <div className="ab-float ab-float-1">
              <strong>ARD ✓</strong>
              <small>In every lift</small>
            </div>
            <div className="ab-float ab-float-2">
              <strong>98%</strong>
              <small>On-time delivery</small>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MARQUEE STRIP ============ */}
      <div className="ab-strip" aria-hidden="true">
        <div className="ab-track">
          {[0, 1].map((n) => (
            <div className="ab-track-set" key={n}>
              <span>
                <i />
                Since 2014 in Chennai
              </span>
              <span>
                <i />
                ISO 9001:2015 Certified
              </span>
              <span>
                <i />
                CEIG &amp; TN Lifts Act Compliant
              </span>
              <span>
                <i />
                500+ Installations
              </span>
              <span>
                <i />
                350+ Under AMC
              </span>
              <span>
                <i />
                Chennai • Trichy • Tamil Nadu
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ============ OUR STORY & WHAT DEFINES US ============ */}
      <section className="ab-story">
        <div className="ab-container">
          <div className="ab-story-grid">
            <div className="ab-story-media rv">
              <div className="ab-story-img-main">
                <img src="/images/about-3.jpg" alt="Commercial elevator installations in Chennai" loading="lazy" />
              </div>
              <div className="ab-story-img-sub">
                <img src="/images/about-4.jpg" alt="Healthcare and residential elevator solutions" loading="lazy" />
                <div className="ab-story-card">
                  <strong>350+</strong>
                  <span>Projects Under Active AMC</span>
                </div>
              </div>
              <div className="ab-evo-banner">
                <div className="ab-evo-step">
                  <small>2014 Foundation</small>
                  <strong>Shine Elevator</strong>
                </div>
                <span className="ab-evo-arrow" aria-hidden="true">→</span>
                <div className="ab-evo-step ab-evo-step-active">
                  <small>Corporate Evolution</small>
                  <strong>Nushine Elevators Pvt. Ltd.</strong>
                </div>
              </div>
              <span className="ab-story-year">
                EST.
                <br />
                2014
              </span>
            </div>

            <div className="ab-story-body">
              <span className="ab-eyebrow rv">Our Story</span>
              <h2 className="ab-h2 rv">
                A Journey Built On <span>Safety &amp; Precision</span>
              </h2>

              <p className="ab-lead rv">
                <strong>Nushine Elevators Private Limited</strong> marks the evolution of{" "}
                <strong>Shine Elevator</strong>, founded in Chennai in 2014 by <strong>Mr. Senthil Kumar</strong> with
                over two decades of elevator industry experience. Driven by growing client trust, expanding field
                operations, and a commitment to higher engineering benchmarks, we have transitioned from our proprietary
                roots into a full-scale private limited enterprise.
              </p>

              <div className="ab-promise-box rv">
                <p>
                  While our corporate identity has grown to embrace next-generation technology and structured project
                  governance, our core promise remains unchanged: delivering safe, reliable, whisper-quiet vertical
                  mobility backed by rapid site execution.
                </p>
              </div>

              <ul className="ab-ticks">
                <li className="rv">
                  <span>✓</span>
                  <div>
                    <strong>500+ Installations &amp; ARD Safety:</strong> Automatic Rescue Devices (ARD) integrated in
                    all lifts across residential, commercial, healthcare, and industrial sectors.
                  </div>
                </li>
                <li className="rv">
                  <span>✓</span>
                  <div>
                    <strong>Tailored Hoistway Engineering:</strong> Customized cabin designs and drive systems built
                    around your exact building structure and traffic needs.
                  </div>
                </li>
                <li className="rv">
                  <span>✓</span>
                  <div>
                    <strong>Expanding Regional &amp; Global Footprint:</strong> Serving Tamil Nadu with our Chennai HQ,
                    Trichy branch office, and growing export operations.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* WHAT DEFINES US - 3 Executive Pillars */}
          <div className="ab-defines-wrap">
            <div className="ab-defines-head rv">
              <span className="ab-eyebrow">Core Pillars</span>
              <h3 className="ab-defines-title">What Defines Us</h3>
              <span className="ab-defines-line" />
            </div>

            <div className="ab-defines-grid">
              {DEFINES_US.map((item, idx) => (
                <article
                  key={item.title}
                  className="ab-def-card rv"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <div className="ab-def-top">
                    <span className="ab-def-icon">{item.icon}</span>
                    <span className="ab-def-num">{item.num}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                  <span className="ab-def-tag">{item.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US - dark contrast cards ============ */}
      <section className="ab-why">
        <div className="ab-container">
          <div className="ab-why-head rv">
            <span className="ab-eyebrow ab-eyebrow-light">Why Choose Us</span>
            <h2 className="ab-h2 ab-h2-light">
              Why Nushine Elevators Is <span>the Right Choice</span>
            </h2>
            <p>
              Choosing the right elevator partner is essential for the safety, performance and long-term value of your
              building. We bring proven industry experience, statutory engineering rigor, and customer-focused service.
            </p>
          </div>
          <div className="ab-why-grid">
            {WHY_POINTS.map((w, i) => (
              <div key={w.t} className="ab-why-card rv" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
                <span className="ab-why-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ab-why-icon">{w.icon}</span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
                <span className="ab-why-line" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VISION & MISSION ============ */}
      <section className="ab-vm">
        <div className="ab-container">
          <div className="ab-sec-head rv">
            <span className="ab-eyebrow">Vision &amp; Mission</span>
            <h2 className="ab-h2">
              Our Vision <span>&amp; Mission</span>
            </h2>
          </div>
          <div className="ab-vm-grid">
            <div className="ab-vision rv">
              <span className="ab-vm-tag">Our Vision</span>
              <div className="ab-quote-mark">“</div>
              <p>
                To become a leading and trusted elevator solutions provider by setting higher standards in safety,
                engineering excellence, innovation and customer satisfaction across India and international markets.
              </p>
              <div className="ab-vision-img">
                <img src="/images/about-5.jpg" alt="Vision - modern commercial spaces" loading="lazy" />
              </div>
            </div>
            <div className="ab-mission rv">
              <span className="ab-vm-tag ab-vm-tag-dark">Our Mission</span>
              <ul>
                {MISSION_POINTS.map((m) => (
                  <li key={m}>
                    <span className="ab-tick-sm">✓</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <div className="ab-mantra">
                <small>Our Mantra for Success</small>
                <strong>“ We Never Compromise on Quality and Safety. ”</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS - counter band ============ */}
      <section className="ab-stats">
        <div className="ab-container">
          <div className="ab-sec-head rv">
            <span className="ab-eyebrow">Experience &amp; Achievements</span>
            <h2 className="ab-h2">
              Experience That Builds Confidence. <span>Achievements That Inspire.</span>
            </h2>
            <p>
              Our achievements reflect over two decades of engineering expertise, structured project governance, and an
              unwavering commitment to lifetime passenger safety.
            </p>
          </div>
          <div className="ab-stat-grid">
            <div className="ab-stat rv">
              <strong>
                <span className="ab-num" data-target="22">
                  0
                </span>
                +
              </strong>
              <span className="ab-stat-l">Years Industry Experience</span>
              <small>Founded 2014 • Led by experts</small>
            </div>
            <div className="ab-stat rv">
              <strong>
                <span className="ab-num" data-target="500">
                  0
                </span>
                +
              </strong>
              <span className="ab-stat-l">Installations Completed</span>
              <small>Residential to industrial</small>
            </div>
            <div className="ab-stat rv">
              <strong>
                <span className="ab-num" data-target="350">
                  0
                </span>
                +
              </strong>
              <span className="ab-stat-l">Projects Under AMC</span>
              <small>Proactive monthly care</small>
            </div>
            <div className="ab-stat rv">
              <strong>
                <span className="ab-num" data-target="98">
                  0
                </span>
                %
              </strong>
              <span className="ab-stat-l">On-Time Delivery</span>
              <small>Material &amp; site handover</small>
            </div>
            <div className="ab-stat rv">
              <strong>
                <span className="ab-num" data-target="100">
                  0
                </span>
                %
              </strong>
              <span className="ab-stat-l">Customer Satisfaction</span>
              <small>ISO 9001:2015 &amp; CEIG rigor</small>
            </div>
            <div className="ab-stat ab-stat-hl rv">
              <strong>24x7</strong>
              <span className="ab-stat-l">Immediate Callback Support</span>
              <small>Certified emergency response</small>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 24H CHALLENGE - timeline feature ============ */}
      <section className="ab-challenge">
        <div className="ab-container ab-ch-grid">
          <div className="ab-ch-body">
            <span className="ab-eyebrow rv">Engineering Milestone</span>
            <h2 className="ab-h2 rv">
              24-Hour Challenge – <span>A New Milestone in Elevator Engineering</span>
            </h2>
            <p className="ab-ch-sub rv">Completing Mechanical Work for a Basic Lift Within Just 24 Hours.</p>
            <p className="ab-text rv">
              At Nushine Elevators, we believe that structured planning, deep technical expertise, and synchronized
              teamwork make extraordinary site execution possible.
            </p>
            <p className="ab-text rv">
              We successfully completed the mechanical work for a basic elevator within 24 hours at Gandhimathi
              Constructions, Perungalathur. This milestone demonstrates our team’s ability to coordinate efficiently,
              execute hoistway work with precision, and deliver within demanding timelines without compromising quality
              or safety.
            </p>
            <div className="ab-timeline rv">
              <div className="ab-tl-step">
                <span>00h</span>
                <small>Mobilize &amp; Layout</small>
              </div>
              <span className="ab-tl-bar" aria-hidden="true" />
              <div className="ab-tl-step">
                <span>08h</span>
                <small>Rails &amp; Structure</small>
              </div>
              <span className="ab-tl-bar" aria-hidden="true" />
              <div className="ab-tl-step">
                <span>16h</span>
                <small>Machine &amp; Cabin</small>
              </div>
              <span className="ab-tl-bar" aria-hidden="true" />
              <div className="ab-tl-step ab-tl-done">
                <span>24h</span>
                <small>Tested &amp; Done ✓</small>
              </div>
            </div>
            <p className="ab-loc rv">📍 Project Location: Gandhimathi Constructions, Perungalathur, Chennai.</p>
          </div>

          <div className="ab-ch-media rv">
            <img src="/images/about-6.jpg" alt="24 hour mechanical work completion site" loading="lazy" />
            <div className="ab-clock">
              <span className="ab-clock-ring" />
              <strong>24</strong>
              <small>HOURS</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}