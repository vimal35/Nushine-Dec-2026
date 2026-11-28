import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const WHY_POINTS = [
  {
    t: "Proven Industry Experience",
    d: "More than 22 years of relevant industry expertise backed by a company established in 2014.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/><path d="M10 9l1.2 1.2L13.5 8l1 1L11 12.5 9.5 11z"/></svg>
    ),
  },
  {
    t: "Complete Elevator Solutions",
    d: "From installation and assembly to modernization and AMC, we manage every stage of elevator service.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
    ),
  },
  {
    t: "Safety-First Engineering",
    d: "We prioritize passenger safety through quality components, ARD installation and systematic testing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
    ),
  },
  {
    t: "Trusted Material Partnerships",
    d: "We collaborate with established component suppliers to maintain product quality and performance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12h8M12 8v8"/><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/></svg>
    ),
  },
  {
    t: "Customized Designs",
    d: "Elevator solutions developed around your building structure, space and operational needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>
    ),
  },
  {
    t: "Professional Technical Team",
    d: "Skilled professionals focused on accurate installation, testing and maintenance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
    ),
  },
  {
    t: "Reliable After-Sales Support",
    d: "Immediate callback assistance and dependable maintenance support for our customers.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z"/></svg>
    ),
  },
  {
    t: "Transparent Project Handover",
    d: "Quality checks, testing and live demonstrations before handing over completed installations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/></svg>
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
    document.title = "About Us | Shine Elevators - Since 2014, Chennai & Trichy";
    window.scrollTo(0, 0);
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = "About Shine Elevators - 22+ years experience, 500+ installations, 350+ AMC projects. Safety-first elevator company in Chennai & Trichy since 2014.";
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
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("rv-on"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    els.forEach((el) => io.observe(el));
    if (!("IntersectionObserver" in window)) els.forEach((el) => el.classList.add("rv-on"));

    // counters
    const nums = pageRef.current ? pageRef.current.querySelectorAll(".ab-num") : [];
    const cio = new IntersectionObserver((entries) => {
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
    }, { threshold: 0.4 });
    nums.forEach((n) => cio.observe(n));

    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); cio.disconnect(); };
  }, []);

  return (
    <main ref={pageRef} className="ab-page">
      <div className="ab-progress"><span ref={barRef} className="ab-progress-bar" /></div>

      {/* ============ HERO - split editorial ============ */}
      <section className="ab-hero">
        <div className="ab-hero-bg" aria-hidden="true">
          <span className="ab-blob ab-blob-1" />
          <span className="ab-blob ab-blob-2" />
          <span className="ab-grid-bg" />
        </div>
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-left">
            
            <h1 className="ab-title rv">About <span>Shine Elevators</span></h1>
            <p className="ab-sub rv">Engineering Trust. Delivering Safety. Elevating Every Journey.</p>
            <p className="ab-desc rv">
              Shine Elevators is a professionally driven elevator solutions company established in 2014 in Chennai.
              Founded by <strong>Mr. Senthil Kumar</strong> with more than <strong>22 years</strong> of industry experience,
              we specialize in installation, assembly, maintenance, modernization and customized lifts.
            </p>
            <div className="ab-hero-btns rv">
              <Link to="/services" className="ab-btn ab-btn-gold">Explore Our Services →</Link>
              <Link to="/contact" className="ab-btn ab-btn-dark">Get in Touch</Link>
            </div>
            <div className="ab-founder rv">
              <div className="ab-avatar">SK</div>
              <div>
                <strong>Mr. Senthil Kumar</strong>
                <small>Founder • 22+ Years Elevator Expertise</small>
              </div>
              <span className="ab-founder-quote">“ We Never Compromise on Quality and Safety. ”</span>
            </div>
          </div>

          <div className="ab-hero-right rv">
            <div className="ab-photo-main">
              <img src="/images/about-1.jpg" alt="High-rise residential elevator projects by Shine Elevators" loading="eager" />
              <span className="ab-photo-tag">✓ 500+ Installations Delivered</span>
            </div>
            <div className="ab-photo-small">
              <img src="/images/about-2.jpg" alt="Elevator technician precision work" loading="lazy" />
            </div>
            <div className="ab-exp-badge">
              <strong>22+</strong>
              <small>YEARS<br />EXPERIENCE</small>
            </div>
            <div className="ab-float ab-float-1"><strong>ARD ✓</strong><small>In every lift</small></div>
            <div className="ab-float ab-float-2"><strong>98%</strong><small>On-time delivery</small></div>
          </div>
        </div>
      </section>

      <div className="ab-strip" aria-hidden="true">
        <div className="ab-track">
          {[0, 1].map((n) => (
            <div className="ab-track-set" key={n}>
              <span><i />Since 2014</span><span><i />500+ Installations</span><span><i />350+ Under AMC</span><span><i />Chennai • Trichy • Tamil Nadu</span>
            </div>
          ))}
        </div>
      </div>

      {/* ============ STORY - magazine layout ============ */}
      <section className="ab-story">
        <div className="ab-container ab-story-grid">
          <div className="ab-story-media rv">
            <div className="ab-story-img-main">
              <img src="/images/about-3.jpg" alt="Commercial elevator installations" loading="lazy" />
            </div>
            <div className="ab-story-img-sub">
              <img src="/images/about-4.jpg" alt="Healthcare elevator solutions" loading="lazy" />
              <div className="ab-story-card">
                <strong>350+</strong><span>Projects under AMC</span>
              </div>
            </div>
            <span className="ab-story-year">EST.<br />2014</span>
          </div>

          <div className="ab-story-body">
            <span className="ab-eyebrow rv">Our Story</span>
            <h2 className="ab-h2 rv">A Journey Built On <span>Safety & Precision</span></h2>
            <p className="ab-lead rv">
              Our journey began with a clear commitment to delivering safe, reliable and high-quality elevator systems.
              Over the years, we have successfully completed more than 500 elevator installations across different sectors
              and provide annual maintenance for more than 350 projects.
            </p>
            <div className="ab-story-cols rv">
              <p>Our expertise covers residential, commercial, healthcare and industrial elevator requirements. We work with trusted component manufacturers and premium material suppliers to maintain consistent quality.</p>
              <p>Every project is handled by experienced professionals with strong focus on precision and safety. We follow systematic quality inspections throughout installation and testing.</p>
            </div>
            <ul className="ab-ticks">
              <li className="rv"><span>✓</span>Automatic Rescue Devices (ARD) in all lifts for power-failure safety</li>
              <li className="rv"><span>✓</span>Customized designs to match building structure & customer need</li>
              <li className="rv"><span>✓</span>Expanding network — Trichy branch + exports reflecting growth</li>
            </ul>
            <p className="ab-story-note rv">
              With our expanding service network, we proudly serve customers across multiple locations in Tamil Nadu.
              Our recent expansion into Trichy and growing export operations reflect our commitment to business growth.
            </p>
          </div>
        </div>
      </section>

      {/* ============ WHY - dark contrast cards ============ */}
      <section className="ab-why">
        <div className="ab-container">
          <div className="ab-why-head rv">
            <span className="ab-eyebrow ab-eyebrow-light">Why Choose Us</span>
            <h2 className="ab-h2 ab-h2-light">Why Shine Elevators Is <span>the Right Choice</span></h2>
            <p>Choosing the right elevator partner is essential for the safety, performance and long-term value of your building. We bring industry experience, engineering knowledge and customer-focused service.</p>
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

      {/* ============ VISION MISSION - 3 panel ============ */}
      <section className="ab-vm">
        <div className="ab-container">
          <div className="ab-sec-head rv">
            <span className="ab-eyebrow">Vision & Mission</span>
            <h2 className="ab-h2">Our Vision <span>& Mission</span></h2>
          </div>
          <div className="ab-vm-grid">
            <div className="ab-vision rv">
              <span className="ab-vm-tag">Our Vision</span>
              <div className="ab-quote-mark">“</div>
              <p>To become a leading and trusted elevator solutions provider by setting higher standards in safety, engineering excellence, innovation and customer satisfaction across India and international markets.</p>
              <div className="ab-vision-img">
                <img src="/images/about-5.jpg" alt="Vision - modern commercial spaces" loading="lazy" />
              </div>
            </div>
            <div className="ab-mission rv">
              <span className="ab-vm-tag ab-vm-tag-dark">Our Mission</span>
              <ul>
                {MISSION_POINTS.map((m) => (
                  <li key={m}><span className="ab-tick-sm">✓</span>{m}</li>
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
            <span className="ab-eyebrow">Experience & Achievements</span>
            <h2 className="ab-h2">Experience That Builds Confidence. <span>Achievements That Inspire.</span></h2>
            <p>Our achievements reflect years of engineering experience, dedicated teamwork and an unwavering commitment to customer satisfaction.</p>
          </div>
          <div className="ab-stat-grid">
            <div className="ab-stat rv"><strong><span className="ab-num" data-target="22">0</span>+</strong><span className="ab-stat-l">Years Industry Experience</span><small>Founded 2014 • Led by experts</small></div>
            <div className="ab-stat rv"><strong><span className="ab-num" data-target="500">0</span>+</strong><span className="ab-stat-l">Installations Completed</span><small>Residential to industrial</small></div>
            <div className="ab-stat rv"><strong><span className="ab-num" data-target="350">0</span>+</strong><span className="ab-stat-l">Projects Under AMC</span><small>Annual maintenance care</small></div>
            <div className="ab-stat rv"><strong><span className="ab-num" data-target="98">0</span>%</strong><span className="ab-stat-l">On-Time Delivery</span><small>Material & handover</small></div>
            <div className="ab-stat rv"><strong><span className="ab-num" data-target="100">0</span>%</strong><span className="ab-stat-l">Customer Satisfaction</span><small>Quality & safety focus</small></div>
            <div className="ab-stat ab-stat-hl rv"><strong>24x7</strong><span className="ab-stat-l">Immediate Callback Support</span><small>Dependable after-sales</small></div>
          </div>
        </div>
      </section>

      {/* ============ 24H CHALLENGE - timeline feature ============ */}
      <section className="ab-challenge">
        <div className="ab-container ab-ch-grid">
          <div className="ab-ch-body">
            <span className="ab-eyebrow rv">Milestone</span>
            <h2 className="ab-h2 rv">24-Hour Challenge – <span>A New Milestone in Elevator Engineering</span></h2>
            <p className="ab-ch-sub rv">Completing Mechanical Work for a Basic Lift Within Just 24 Hours.</p>
            <p className="ab-text rv">At Shine Elevators, we believe that effective planning, technical expertise and teamwork make extraordinary achievements possible.</p>
            <p className="ab-text rv">We successfully completed the mechanical work for a basic elevator within 24 hours at Gandhimathi Constructions, Perungalathur. This achievement demonstrates our team's ability to coordinate efficiently, execute technical work with precision and deliver within challenging timelines without compromising quality and safety.</p>
            <div className="ab-timeline rv">
              <div className="ab-tl-step"><span>00h</span><small>Mobilize & Layout</small></div>
              <span className="ab-tl-bar" />
              <div className="ab-tl-step"><span>08h</span><small>Rails & Structure</small></div>
              <span className="ab-tl-bar" />
              <div className="ab-tl-step"><span>16h</span><small>Machine & Wiring</small></div>
              <span className="ab-tl-bar" />
              <div className="ab-tl-step ab-tl-done"><span>24h</span><small>Tested & Done ✓</small></div>
            </div>
            <p className="ab-loc rv">📍 Project Location: Gandhimathi Constructions, Perungalathur.</p>
            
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

      {/* ============ EXPANSION - globe cards ============ */}
      <section className="ab-expand">
        <div className="ab-container">
          <div className="ab-sec-head rv">
            <span className="ab-eyebrow">Expansion & Global Reach</span>
            <h2 className="ab-h2">Growing <span>Beyond Boundaries</span></h2>
            <p>Shine Elevators continues to expand through manufacturing support, installation, maintenance and material supply — strengthening presence across Tamil Nadu and beyond.</p>
          </div>
          <div className="ab-exp-grid">
            <div className="ab-exp-card rv">
              <span className="ab-exp-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>
              </span>
              <h3>Headquarters • Chennai</h3>
              <p>Nanmangalam manufacturing support, installation & material supply hub serving Chennai & nearby districts.</p>
              <small>✓ Installation ✓ AMC ✓ Spares</small>
            </div>
            <div className="ab-exp-card ab-exp-main rv">
              <span className="ab-exp-badge2">2nd Branch</span>
              <span className="ab-exp-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </span>
              <h3>Rockfort City • Trichy</h3>
              <p>With the launch of our second branch in Trichy, we are improving service accessibility across Tamil Nadu.</p>
              <small>✓ Faster response ✓ Local team</small>
            </div>
            <div className="ab-exp-card rv">
              <span className="ab-exp-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
              </span>
              <h3>Exports • Netherlands & Beyond</h3>
              <p>We export elevator materials to neighbouring states and international markets, including work associated with Mr. Marine in the Netherlands.</p>
              <small>✓ Global sourcing ✓ New markets</small>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      
    </main>
  );
}