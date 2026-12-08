// LiftSolutions.jsx
import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  MoveUp,
  Home,
  HeartPulse,
  ArrowUpFromLine,
  Sparkles,
  Gauge,
  Package,
  Factory,
  Wind,
  Cog,
  Car,
} from "lucide-react";
import "./LiftSolutions.css";

const LIFT_TYPES = [
  {
    name: "Home Lifts",
    icon: Home,
    description:
      "Compact residential elevators designed specifically for private homes, duplexes and villas. Available in space-saving Machine Room-Less (MRL) and hydraulic configurations that fit into existing stairwells with minimal civil modifications. Whisper-quiet operation, customizable cabin finishes and ARD safety systems ensure comfortable and secure vertical travel for every family member.",
  },
  {
    name: "Hospital Lifts",
    icon: HeartPulse,
    description:
      "Specialized elevators engineered for healthcare environments requiring stretcher and wheelchair accessibility. Wider cabin dimensions, smooth acceleration profiles and anti-bacterial stainless steel interiors protect patients, medical equipment and staff during transit. Compliant with hospital-grade safety standards for reliable daily operation.",
  },
  {
    name: "Stretcher Lifts",
    icon: ArrowUpFromLine,
    description:
      "Wide-platform elevators designed to safely transport stretchers, wheelchairs and medical gurneys between floors. Spacious cabins with flat flooring and generous door openings accommodate full-length stretchers comfortably. Gentle leveling and soft-start/stop technology ensure patient safety during every transfer.",
  },
  {
    name: "Capsule Lifts",
    icon: Sparkles,
    description:
      "Elegant glass-enclosed elevators that offer panoramic views while ascending through building interiors. Popular in shopping malls, hotels, corporate headquarters and modern commercial complexes for their striking aesthetic appeal. Available in round and rectangular configurations with premium SS and gold-finish cabins.",
  },
  {
    name: "Hydraulic Lifts",
    icon: Gauge,
    description:
      "Power-driven elevators that use hydraulic fluid and precision pistons to provide smooth and controlled vertical movement. Ideal for low-rise buildings with heavy load requirements and limited headroom availability. Minimal noise during operation makes them suitable for residential and commercial applications alike.",
  },
  {
    name: "Dumbwaiter Lifts",
    icon: Package,
    description:
      "Compact service elevators designed for transporting food, documents, pharmaceuticals and lightweight supplies between multiple floors. Their small footprint and efficient drive systems make them ideal for restaurants, hospitals, hotels and office complexes where quick inter-floor delivery is essential.",
  },
  {
    name: "Industrial Lifts",
    icon: Factory,
    description:
      "Heavy-duty elevators built specifically for manufacturing plants, warehouses and industrial facilities. Designed to withstand extreme loads, harsh operating conditions and high-volume material transportation requirements. Reinforced steel cabins and powerful traction systems ensure reliable performance under demanding industrial workloads.",
  },
  {
    name: "Panoramic Lifts",
    icon: Wind,
    description:
      "Expansive glass-walled elevators that provide unobstructed 360-degree views while transporting passengers between floors. Widely installed in premium hotels, luxury commercial complexes and landmark buildings to enhance architectural aesthetics. Advanced LED lighting and premium cabin designs create a truly memorable travel experience.",
  },
  {
    name: "Goods Lifts",
    icon: Cog,
    description:
      "Durable elevators engineered for moving heavy goods, raw materials and packaged products between multiple levels. Reinforced cabin floors, powerful drive motors and wide door openings accommodate bulky and weighty loads efficiently. Widely used in warehouses, factories, retail outlets and distribution centers across Chennai and Tamil Nadu.",
  },
  {
    name: "Car Parking Lifts",
    icon: Car,
    description:
      "Vertical vehicle elevators that maximize available parking space by stacking cars on multiple mechanical levels. Ideal for urban residential complexes, commercial buildings and dealership showrooms where horizontal parking area is severely limited. Robust steel platform construction ensures safe and reliable vehicle transport.",
  },
];

const LiftSolutions = ({ onEnquire }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((previous) => (previous === index ? null : index));
  };

  const handleExplore = () => {
    onEnquire?.();
  };

  return (
    <section
      className="lts-section"
      id="shine-lifts"
      aria-labelledby="lts-heading"
    >
      <div className="lts-container">
        <div className="lts-grid">
          {/* Left Content */}
          <div className="lts-content">
            <span className="lts-eyebrow">
              <span className="lts-eyebrow-line" aria-hidden="true" />
              OUR LIFT SOLUTIONS
            </span>

            <h2 id="lts-heading">
              Elevator Solutions <span>Designed for Every Building</span>
            </h2>

            <p className="lts-intro">
              From compact residential elevators to high-capacity commercial
              and industrial lifts, we provide solutions for different building
              types and operational requirements.
            </p>

            {/* Lift Types Grid */}
            <div
              className="lts-types-grid"
              role="list"
              aria-label="Elevator types"
            >
              {LIFT_TYPES.map((lift, index) => {
                const Icon = lift.icon;
                const isActive = activeIndex === index;

                return (
                  <button
                    key={lift.name}
                    type="button"
                    role="listitem"
                    className={`lts-type-card ${isActive ? "active" : ""}`}
                    aria-expanded={isActive}
                    aria-controls={`lts-explanation-${index}`}
                    onClick={() => handleToggle(index)}
                  >
                    <span className="lts-type-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>

                    <span className="lts-type-name">{lift.name}</span>

                    <ChevronRight
                      className="lts-type-chevron"
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Explanation Panel */}
            {activeIndex !== null && (
              <div
                id={`lts-explanation-${activeIndex}`}
                className="lts-explanation-panel"
                role="region"
                aria-label={`${LIFT_TYPES[activeIndex].name} details`}
              >
                <span
                  className="lts-explanation-arrow"
                  aria-hidden="true"
                >
                  <ChevronDown size={20} />
                </span>

                <div className="lts-explanation-body">
                  <h3>{LIFT_TYPES[activeIndex].name}</h3>
                  <p>{LIFT_TYPES[activeIndex].description}</p>
                </div>
              </div>
            )}

            <button
              type="button"
              className="lts-explore-btn"
              onClick={handleExplore}
            >
              Explore Lift Types
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Right Visual */}
          <div className="lts-visual">
            <div className="lts-visual-image">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1100&q=85"
                alt="Premium modern building interior for customized elevator solutions"
                loading="lazy"
              />
            </div>

            <div className="lts-visual-badge" aria-hidden="true">
              <MoveUp size={30} strokeWidth={1.5} />
            </div>

            <div className="lts-visual-overlay">
              <span className="lts-visual-tag">
                ENGINEERED AROUND YOUR NEEDS
              </span>
              <h3>
                Designed for Every Building. Built for Every Journey.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiftSolutions;