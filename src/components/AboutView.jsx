import React, { useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Wrench, 
  Users, 
  Radio, 
  ArrowRight,
  CheckCircle2,
  CheckCircle,
  Cpu,
  Layers,
  Award
} from 'lucide-react';

export default function AboutView({ onNavigateContact, onOpenDemo }) {
  useEffect(() => {
    // Set page title and meta description per specification
    document.title = "About RESCO. Service Robotics by PDR Videotronics, Mumbai";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "RESCO is the service robotics brand of PDR Videotronics (India) Private Limited, Mumbai. Survey, installation, commissioning and support for indoor delivery robots.";
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const steps = [
    {
      num: "01",
      title: "Survey",
      subtitle: "Pre-installation assessment",
      icon: FileText,
      body: "We walk the route floor by floor, agree the charging position, test the network along the way, and complete a lift pre-inspection with your contractor.",
      deliverable: "Written statement of covered floors & quotation"
    },
    {
      num: "02",
      title: "Install and commission",
      subtitle: "Mapping and integration",
      icon: Wrench,
      body: "The charging dock is fitted, the robot is driven through every operating floor to build its map, the lift module is commissioned, and the live route is tested.",
      deliverable: "Mapped corridor point clouds & certified lift module"
    },
    {
      num: "03",
      title: "Handover",
      subtitle: "Operational readiness",
      icon: Users,
      body: "Acceptance testing, hands-on training for the people who will load it, and a named support contact assigned for your property.",
      deliverable: "Staff operational training & dedicated SLA contact"
    }
  ];

  return (
    <div className="about-page-view">
      {/* ===================================================================
          Section 1 — Split Hero: Narrative & Visual Anchor
          =================================================================== */}
      <section className="about-hero-split" id="about-hero">
        <div className="container">
          <div className="about-hero-split-grid">
            {/* Left Column: Brand Narrative & Entity Details */}
            <div className="about-hero-content-col">
              <span className="section-label">PDR Videotronics · Mumbai</span>
              <h1 className="hero-headline about-split-headline">
                Robots that have to work on a <span className="hero-headline-accent">Tuesday afternoon.</span>
              </h1>
              <p className="hero-subheadline about-split-subheadline">
                RESCO is the service robotics brand of PDR Videotronics (India) Private Limited, a Mumbai engineering company supplying Indian industry since 1974.
              </p>

              <div className="about-operating-card">
                <span className="identity-tag">Operating Entity</span>
                <h3 className="identity-company">PDR Videotronics (India) Private Limited</h3>
                <p className="identity-desc">
                  Deployment, lift coordination, mapping, commissioning and long-term support for RESCO robots across India.
                </p>
                <div className="about-hero-actions">
                  <button 
                    type="button" 
                    className="btn btn-primary btn-lg" 
                    onClick={onOpenDemo}
                    id="aboutHeroDemoBtn"
                  >
                    Book a demo
                  </button>
                  <a 
                    href="#where-we-are" 
                    className="btn btn-secondary btn-lg"
                  >
                    Visit our Tech Center
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Anchor */}
            <div className="about-hero-visual-col">
              <div className="about-hero-frame">
                <img 
                  src="/images/both-robots.jpg" 
                  alt="RESCO M6 and RESCO M5 delivery robots engineered and supported by PDR Videotronics, Mumbai" 
                  className="about-hero-img"
                  width="1200"
                  height="675"
                />
                <div className="about-hero-badge">
                  <div className="about-badge-dot"></div>
                  <div>
                    <div className="about-badge-title">Central Spares &amp; Engineering Depot</div>
                    <div className="about-badge-sub">99 Old Prabhadevi Road, Mumbai 400 025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 1b — 50-Year PDR Heritage & Credibility Strip
          =================================================================== */}
      <section className="about-heritage-band">
        <div className="container">
          <div className="heritage-grid">
            <div className="heritage-item">
              <span className="heritage-num">1974</span>
              <h4 className="heritage-title">50+ Years Legacy</h4>
              <p className="heritage-desc">Five decades supplying Indian heavy industry, precision electronics and automation systems.</p>
            </div>
            <div className="heritage-item">
              <span className="heritage-num">Mumbai</span>
              <h4 className="heritage-title">Central Depot &amp; Spares</h4>
              <p className="heritage-desc">Prabhadevi facility with local hardware inventory, replacement components and named technicians.</p>
            </div>
            <div className="heritage-item">
              <span className="heritage-num">In-House</span>
              <h4 className="heritage-title">Lift &amp; Route Integration</h4>
              <p className="heritage-desc">Direct interface coordination with your licensed elevator contractor (Otis, Schindler, Kone, etc.).</p>
            </div>
            <div className="heritage-item">
              <span className="heritage-num">Direct</span>
              <h4 className="heritage-title">Site Engineers</h4>
              <p className="heritage-desc">Automated telemetry alerts and field engineers who visit your property when needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 2 — Why we are doing this (Large pull-quote)
          =================================================================== */}
      <section className="about-purpose-section alt-bg" id="why-we-are-doing-this">
        <div className="container">
          <div className="about-pullquote-container text-center">
            <span className="section-label" style={{ display: 'block', marginBottom: 20 }}>Why we are doing this</span>
            <blockquote className="about-pullquote">
              &ldquo;Every day, dozens of delivery riders walk into buildings, through lifts and corridors, to people&apos;s front doors. Each one is a stranger inside. And the parcel still waits while a rider searches for the right flat or rushes to his next order. Our robot stops riders at the gate and takes the delivery to the door itself, so strangers stay out and deliveries arrive on time.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 3 — How we work: Connected 3-Step Process Pipeline
          =================================================================== */}
      <section className="about-process-section" id="how-we-work">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-label">How we work</span>
            <h2 className="section-title">From survey to live handover</h2>
            <p className="section-subtitle" style={{ maxWidth: 640, margin: '8px auto 0' }}>
              Every deployment follows a structured engineering procedure with concrete deliverables at each milestone.
            </p>
          </div>

          <div className="process-pipeline-grid">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div className="pipeline-card" key={idx}>
                  <div className="pipeline-header">
                    <span className="pipeline-num">{step.num}</span>
                    <div className="pipeline-icon-box">
                      <IconComp size={22} />
                    </div>
                  </div>
                  <h3 className="pipeline-title">{step.title}</h3>
                  <span className="pipeline-subtitle">{step.subtitle}</span>
                  <p className="pipeline-body">{step.body}</p>
                  
                  <div className="pipeline-deliverable">
                    <CheckCircle2 size={16} className="deliverable-icon" />
                    <span className="deliverable-text">
                      <strong>Deliverable:</strong> {step.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 4 — Support after handover
          =================================================================== */}
      <section className="about-support-section alt-bg" id="support">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-label">Post-deployment</span>
            <h2 className="section-title">Support after handover</h2>
            <p className="section-subtitle" style={{ marginTop: 8 }}>Once the robot is running, we stay with it.</p>
          </div>

          <div className="support-points-grid">
            <div className="support-point-item">
              <h3 className="support-point-title">Faults report themselves</h3>
              <p className="support-point-text">
                If a robot stops unexpectedly, reaches the wrong floor or finds its route blocked, it alerts us on its own. Nobody at the property has to spot it first.
              </p>
            </div>
            <div className="support-point-item">
              <h3 className="support-point-title">Engineers when needed</h3>
              <p className="support-point-text">
                If something can&apos;t be fixed remotely, we send an engineer to your building.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 5 — Where we are (Headquarters & Tech Center)
          =================================================================== */}
      <section className="about-location-section" id="where-we-are">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-label">Headquarters &amp; Tech Center</span>
            <h2 className="section-title">Where we are</h2>
          </div>

          <div className="location-card">
            <div className="location-info">
              <div className="location-icon-wrapper">
                <MapPin size={28} />
              </div>
              <div className="location-text-group">
                <h3 className="location-company-name">PDR Videotronics (India) Private Limited</h3>
                <p className="location-address">
                  99 Old Prabhadevi Road, Mumbai 400 025.
                </p>
                <p className="location-subtext" style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>
                  Central spare parts provisioning depot, fleet engineering lab &amp; client demonstration facility.
                </p>
              </div>
            </div>

            <div className="location-actions">
              <button 
                type="button" 
                className="btn btn-primary btn-lg" 
                onClick={onOpenDemo}
                id="aboutBookDemoBtn"
              >
                Book a demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
