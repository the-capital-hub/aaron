
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  ClipboardList,
  MonitorCog,
  Layers,
  Settings,
  Wrench,
  ShieldCheck,
  Handshake,
  ArrowRight,
  ArrowUpRight,
  HardHat,
  Ruler,
  DoorOpen,
  Cable,
  ClipboardCheck,
  Award,
  Headset,
  BookOpen,
  Cog,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./WorkingProcess.css";

/* =========================================
   WORKING PROCESS DATA
========================================= */

const workingSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We begin by understanding your building, elevator requirements, project objectives and expectations.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Site Inspection & Assessment",
    description:
      "Our team reviews the site, available space, building structure and essential technical requirements.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Planning & Engineering",
    description:
      "Elevator configuration, capacity, layout and technical specifications are planned around the project.",
    icon: MonitorCog,
  },
  {
    number: "04",
    title: "Design & Customization",
    description:
      "Explore cabin finishes, flooring, lighting, panels and available design options.",
    icon: Layers,
  },
  {
    number: "05",
    title: "Preparation & Procurement",
    description:
      "Approved specifications guide component preparation, sourcing and installation coordination.",
    icon: Settings,
  },
  {
    number: "06",
    title: "Professional Installation",
    description:
      "Elevator components and systems are installed according to the approved technical plan.",
    icon: Wrench,
  },
  {
    number: "07",
    title: "Testing & Safety Inspection",
    description:
      "Relevant operational, performance and safety checks are carried out before handover.",
    icon: ShieldCheck,
  },
  {
    number: "08",
    title: "Handover & Maintenance",
    description:
      "The handover process includes system guidance and discussion of ongoing service requirements.",
    icon: Handshake,
  },
];

/* =========================================
   INSTALLATION STAGES
========================================= */

const installationStages = [
  {
    number: "01",
    title: "Site Preparation",
    description:
      "Preparing the elevator shaft, pit, overhead clearance and site access.",
    image: "/assets/images/process/site-preparation.webp",
    icon: HardHat,
    details:
      "Before installation begins, the site is reviewed against approved drawings and technical requirements. Shaft dimensions, pit conditions, overhead clearance, access and electrical provisions are assessed to establish site readiness.",
    checks: [
      "Shaft dimensions and alignment",
      "Pit and overhead clearance",
      "Site access and working conditions",
      "Required electrical provisions",
    ],
  },
  {
    number: "02",
    title: "Guide Rail Installation",
    description:
      "Positioning and aligning guide rails, brackets and supports.",
    image: "/assets/images/process/guide-rail.webp",
    icon: Ruler,
    details:
      "Guide rails and their supporting brackets are installed according to the approved elevator design. Their positioning and alignment are checked to support the intended movement of the elevator car and counterweight, where applicable.",
    checks: [
      "Guide rail positioning",
      "Bracket installation",
      "Vertical alignment",
      "Fixing and support inspection",
    ],
  },
  {
    number: "03",
    title: "Landing Door Installation",
    description:
      "Fitting elevator landing door frames and door assemblies.",
    image: "/assets/images/process/landing-door.webp",
    icon: DoorOpen,
    details:
      "Landing door frames, panels and related mechanisms are fitted and aligned at the designated floors. Door movement and interlocking arrangements are checked as part of the installation process.",
    checks: [
      "Door frame positioning",
      "Panel alignment",
      "Door movement",
      "Interlocking arrangement checks",
    ],
  },
  {
    number: "04",
    title: "Machine Installation",
    description:
      "Installing the traction machine, drive and associated equipment.",
    image: "/assets/images/process/machine-installation.webp",
    icon: Cog,
    details:
      "The elevator machine and associated drive equipment are installed according to the selected elevator configuration and manufacturer specifications. Mounting, positioning and related connections are reviewed.",
    checks: [
      "Machine positioning",
      "Mounting and support",
      "Drive equipment connections",
      "Installation verification",
    ],
  },
  {
    number: "05",
    title: "Cabin Installation",
    description:
      "Assembling the cabin structure, panels, lighting and finishes.",
    image: "/assets/images/process/cabin-installation.webp",
    icon: Layers,
    details:
      "The elevator cabin structure is assembled with the approved interior components. Cabin panels, flooring, ceiling, lighting, fixtures and selected finishes are fitted according to the project design.",
    checks: [
      "Cabin structure assembly",
      "Interior panel fitting",
      "Flooring and ceiling",
      "Lighting and fixtures",
    ],
  },
  {
    number: "06",
    title: "Electrical & Control Work",
    description:
      "Connecting wiring, controller, operating panels and system interfaces.",
    image: "/assets/images/process/electrical-control.webp",
    icon: Cable,
    details:
      "Electrical connections, controller wiring, operating panels and related interfaces are installed according to the approved electrical design. Connections are reviewed before system testing.",
    checks: [
      "Controller installation",
      "Electrical connections",
      "Operating panel setup",
      "Wiring and interface checks",
    ],
  },
  {
    number: "07",
    title: "Safety System Setup",
    description:
      "Installing and checking applicable safety and emergency systems.",
    image: "/assets/images/process/safety-system.webp",
    icon: ShieldCheck,
    details:
      "Applicable safety devices and emergency arrangements are installed and inspected. Their configuration and operation are reviewed against the selected elevator design and applicable requirements.",
    checks: [
      "Safety device installation",
      "Emergency arrangements",
      "Door safety functions",
      "Applicable safety verification",
    ],
  },
  {
    number: "08",
    title: "Testing & Commissioning",
    description:
      "Checking elevator operation, performance and system readiness.",
    image: "/assets/images/process/testing.webp",
    icon: ClipboardCheck,
    details:
      "The completed installation undergoes relevant operational and safety checks. Travel, leveling, door operation, controls and applicable safety functions are verified before handover, subject to required inspections and approvals.",
    checks: [
      "Elevator travel and leveling",
      "Door operation",
      "Control system checks",
      "Applicable commissioning checks",
    ],
  },
];

/* =========================================
   QUALITY AND SUPPORT DATA
========================================= */

const qualityChecks = [
  {
    title: "Site Inspection",
    subtitle: "Site readiness and verification",
    icon: ClipboardList,
  },
  {
    title: "Component Quality",
    subtitle: "Component condition checks",
    icon: Settings,
  },
  {
    title: "Installation Review",
    subtitle: "Workmanship and alignment",
    icon: ClipboardCheck,
  },
  {
    title: "Safety Verification",
    subtitle: "Applicable safety functions",
    icon: ShieldCheck,
  },
  {
    title: "Final Testing",
    subtitle: "Operational verification",
    icon: Award,
  },
];

const supportServices = [
  {
    title: "System Handover",
    description: "Project documentation and handover guidance.",
    icon: Cog,
  },
  {
    title: "User Guidance",
    description: "Understanding elevator operation.",
    icon: BookOpen,
  },
  {
    title: "Maintenance",
    description: "Discussing ongoing maintenance needs.",
    icon: ShieldCheck,
  },
  {
    title: "Technical Support",
    description: "Assistance for service related queries.",
    icon: Headset,
  },
];

/* =========================================
   MAIN COMPONENT
========================================= */

const WorkingProcess = () => {
  const [activeStage, setActiveStage] = useState(0);

  const selectedStage = installationStages[activeStage];

  const handleNextStage = () => {
    setActiveStage((current) =>
      (current + 1) % installationStages.length
    );
  };

  const handlePreviousStage = () => {
    setActiveStage((current) =>
      (current - 1 + installationStages.length) %
      installationStages.length
    );
  };

  return (
    <main className="mnc-process-page">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="mnc-process-hero">
        <div className="mnc-process-hero-image">
          <img
            src="/assets/images/process/process-hero.webp"
            alt="Elevator engineering and installation"
            fetchPriority="high"
          />
        </div>

        <div className="mnc-process-hero-overlay" />

        <div className="mnc-process-container mnc-process-hero-inner">
          <div className="mnc-process-hero-copy">
            <Eyebrow>OUR WORKING PROCESS</Eyebrow>

            <h1>
              From Planning to
              <br />
              <span>Installation.</span>
            </h1>

            <h2>Every Step. Carefully Engineered.</h2>

            <p>
              Discover how we approach elevator planning, technical
              coordination, installation, testing and handover.
              Every stage is guided by project requirements and
              approved specifications.
            </p>

            <div className="mnc-process-hero-actions">
              <Link
                to="/#contact"
                className="mnc-process-primary-btn"
              >
                Request a Consultation
                <ArrowRight size={17} />
              </Link>

              <a
                href="#process-overview"
                className="mnc-process-outline-btn"
              >
                Explore Our Process
              </a>
            </div>
          </div>

          <div className="mnc-process-hero-tag">
            <span />
            ENGINEERING WITH PRECISION
          </div>
        </div>
      </section>

      {/* =====================================
          EIGHT STEP WORKING PROCESS
      ====================================== */}

      <section
        className="mnc-process-overview"
        id="process-overview"
      >
        <div className="mnc-process-container">
          <div className="mnc-process-section-heading">
            <Eyebrow>OUR APPROACH</Eyebrow>

            <h2>
              Our <span>8 Step</span> Working Process
            </h2>

            <p>
              A structured journey from the first conversation
              to the final project handover.
            </p>
          </div>

          <div className="mnc-process-timeline">
            {workingSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  className="mnc-process-timeline-item"
                  key={step.number}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="mnc-process-step-number">
                    {step.number}
                  </span>

                  <div className="mnc-process-step-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          INSTALLATION PROCESS
      ====================================== */}

      <section className="mnc-process-installation">
        <div className="mnc-process-container">
          <div className="mnc-process-installation-layout">

            <div className="mnc-process-installation-intro">
              <Eyebrow>INSTALLATION PROCESS</Eyebrow>

              <h2>
                How Elevator
                <span> Installation </span>
                Works
              </h2>

              <p>
                Explore the major stages involved in an elevator
                installation. Each stage follows the selected
                system design, manufacturer instructions and
                project requirements.
              </p>

              <div className="mnc-process-intro-image">
                <img
                  src="/assets/images/process/installation-overview.webp"
                  alt="Elevator installation overview"
                  loading="lazy"
                />
              </div>

              <div className="mnc-process-intro-note">
                <ShieldCheck size={19} />
                <span>
                  Installation is carried out according to the
                  approved project specifications.
                </span>
              </div>
            </div>

            <div className="mnc-process-stage-area">

              <div className="mnc-process-stage-heading">
                <div>
                  <span>STEP BY STEP</span>
                  <h3>Installation Stages</h3>
                </div>

                <span className="mnc-process-stage-total">
                  08 STAGES
                </span>
              </div>

              <div className="mnc-process-stage-grid">
                {installationStages.map((stage, index) => {
                  const Icon = stage.icon;
                  const isActive = activeStage === index;

                  return (
                    <button
                      type="button"
                      key={stage.number}
                      className={`mnc-process-stage-card ${
                        isActive ? "active" : ""
                      }`}
                      onClick={() => setActiveStage(index)}
                      aria-pressed={isActive}
                      aria-label={`View details for ${stage.title}`}
                    >
                      <div className="mnc-process-stage-image">
                        <img
                          src={stage.image}
                          alt={stage.title}
                          loading="lazy"
                        />

                        <span className="mnc-process-stage-badge">
                          {stage.number}
                        </span>

                        <span className="mnc-process-stage-icon">
                          <Icon size={18} />
                        </span>
                      </div>

                      <div className="mnc-process-stage-content">
                        <h3>{stage.title}</h3>
                        <p>{stage.description}</p>
                      </div>

                      <span className="mnc-process-stage-indicator">
                        {isActive ? (
                          <CheckCircle2 size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SELECTED STAGE DETAILS */}

              <div
                className="mnc-process-stage-detail"
                aria-live="polite"
                key={selectedStage.number}
              >
                <div className="mnc-process-detail-number">
                  {selectedStage.number}
                </div>

                <div className="mnc-process-detail-content">
                  <span>INSTALLATION STAGE</span>

                  <h3>{selectedStage.title}</h3>

                  <p>{selectedStage.details}</p>

                  <div className="mnc-process-detail-checks">
                    {selectedStage.checks.map((check) => (
                      <span key={check}>
                        <CheckCircle2 size={14} />
                        {check}
                      </span>
                    ))}
                  </div>

                  <div className="mnc-process-detail-navigation">
                    <button
                      type="button"
                      onClick={handlePreviousStage}
                      aria-label="Previous installation stage"
                    >
                      Previous Stage
                    </button>

                    <span>
                      {activeStage + 1} / {installationStages.length}
                    </span>

                    <button
                      type="button"
                      onClick={handleNextStage}
                      aria-label="Next installation stage"
                    >
                      Next Stage
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          QUALITY AND SAFETY
      ====================================== */}

      <section className="mnc-process-quality">
        <div className="mnc-process-quality-image">
          <img
            src="/assets/images/process/quality-inspection.webp"
            alt="Elevator quality inspection"
            loading="lazy"
          />
        </div>

        <div className="mnc-process-quality-overlay" />

        <div className="mnc-process-container mnc-process-quality-inner">

          <div className="mnc-process-quality-heading">
            <Eyebrow>QUALITY & SAFETY</Eyebrow>

            <h2>
              Quality Checks
              <br />
              At Every Stage
            </h2>

            <p>
              Attention to installation quality, system verification
              and applicable safety requirements is an important
              part of the project process.
            </p>
          </div>

          <div className="mnc-process-quality-list">
            {qualityChecks.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="mnc-process-quality-item"
                  key={item.title}
                >
                  <Icon size={31} strokeWidth={1.7} />

                  <h3>{item.title}</h3>

                  <p>{item.subtitle}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* =====================================
          AFTER INSTALLATION SUPPORT
      ====================================== */}

      <section className="mnc-process-support">
        <div className="mnc-process-container">
          <div className="mnc-process-support-layout">

            <div className="mnc-process-support-image">
              <img
                src="/assets/images/process/after-installation.webp"
                alt="Elevator engineer providing customer guidance"
                loading="lazy"
              />
            </div>

            <div className="mnc-process-support-copy">
              <Eyebrow>BEYOND INSTALLATION</Eyebrow>

              <h2>After Installation Support</h2>

              <p>
                The project continues beyond installation. We can
                guide customers through elevator operation and
                discuss maintenance and technical support
                requirements based on the service arrangement.
              </p>
            </div>

            <div className="mnc-process-support-services">
              {supportServices.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    className="mnc-process-support-item"
                    key={service.title}
                  >
                    <Icon size={29} strokeWidth={1.7} />

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>
                  </article>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ====================================== */}

      <section className="mnc-process-cta">
        <div className="mnc-process-cta-image">
          <img
            src="/assets/images/process/process-cta.webp"
            alt="Premium modern elevator interior"
            loading="lazy"
          />
        </div>

        <div className="mnc-process-cta-overlay" />

        <div className="mnc-process-container mnc-process-cta-inner">

          <div className="mnc-process-cta-copy">
            <Eyebrow>READY TO START?</Eyebrow>

            <h2>
              Ready to Plan Your
              <span> Elevator Project?</span>
            </h2>

            <p>
              Tell us about your building and elevator requirements.
              Let's discuss a suitable solution for your project.
            </p>
          </div>

          <div className="mnc-process-cta-actions">
            <Link
              to="/#contact"
              className="mnc-process-primary-btn"
            >
              Request a Consultation
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/#contact"
              className="mnc-process-contact-btn"
            >
              Contact Us
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
};

export default WorkingProcess;
