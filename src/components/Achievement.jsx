

import React from "react";
import { MapPin, CheckCircle2 } from "lucide-react";
import "./Achievement.css";

const Achievement = () => {
  const highlights = [
    "Mechanical work completed within 24 hours",
    "Professional technical team coordination",
    "Efficient project execution",
    "Quality-focused installation approach",
    "Commitment to safety and precision",
  ];

  return (
    <section className="achievement-section">
      <div className="achievement-container">

        {/* Left Image */}
        <div className="achievement-image-wrapper">
          <img
            src="images/services-3.jpg"
            alt="Shine Elevators mechanical installation"
            className="achievement-image"
          />

          <div className="achievement-image-label">
            Elevator Mechanical Installation
          </div>

          <div className="achievement-time-badge">
            <span className="achievement-number">24</span>
            <span className="achievement-time-text">
              HOURS
              <br />
              COMPLETED
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="achievement-content">
          <span className="achievement-eyebrow">
            FEATURED ACHIEVEMENT
          </span>

          <h2 className="achievement-heading">
            24-Hour Basic Lift
            <br />
            Mechanical Work
            <br />
            Completion
          </h2>

          <div className="achievement-location">
            <MapPin size={17} strokeWidth={2.5} />
            <span>
              Gandhimathi Constructions, Perungalathur
            </span>
          </div>

          <div className="achievement-divider"></div>

          <p className="achievement-description">
            Shine Elevators successfully completed the mechanical
            work for a basic elevator within 24 hours at
            Gandhimathi Constructions, Perungalathur. This
            milestone reflects our team's technical capabilities,
            efficient project coordination and commitment to
            timely execution.
          </p>

          <div className="achievement-highlights">
            {highlights.map((item, index) => (
              <div className="achievement-highlight" key={index}>
                <CheckCircle2
                  size={21}
                  className="achievement-check-icon"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="achievement-buttons">
            <a href="/contact" className="achievement-enquiry-btn">
              Enquire About Our Services
            </a>

            <a
              href="tel:9884849091"
              className="achievement-call-btn"
            >
              Call 98848 49091
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievement;
