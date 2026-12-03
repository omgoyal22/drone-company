import React, { useEffect } from 'react';
import { MapPin, Phone, Mail, Radio, Wrench, ArrowUpRight } from 'lucide-react';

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
            <span className="section-label" style={{ display: 'block', marginBottom: 14 }}>Why we are doing this</span>
            <div className="about-quote-accent" aria-hidden="true"></div>
            <blockquote className="about-pullquote">
              &ldquo;Every day, dozens of delivery riders walk into buildings, through lifts and corridors, to people&apos;s front doors. Each one is a stranger inside. And the parcel still waits while a rider searches for the right flat or rushes to his next order. Our robot stops riders at the gate and takes the delivery to the door itself, so strangers stay out and deliveries arrive on time.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 3 — Support after handover
          =================================================================== */}
      <section className="about-support-section" id="support">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-label">Post-deployment</span>
            <h2 className="section-title">Support after handover</h2>
            <p className="section-subtitle" style={{ marginTop: 8 }}>Once the robot is running, we stay with it.</p>
          </div>

          <div className="support-points-grid">
            <div className="support-point-item">
              <div className="support-card-top">
                <div className="support-icon-box">
                  <Radio size={22} />
                </div>
                <span className="support-status-pill">
                  <span className="status-live-dot"></span>
                  Auto-telemetry
                </span>
              </div>
              <h3 className="support-point-title">Faults report themselves</h3>
              <p className="support-point-text">
                If a robot stops unexpectedly, reaches the wrong floor or finds its route blocked, it alerts us on its own. Nobody at the property has to spot it first.
              </p>
              <div className="support-card-footer">
                <span>Automated alert to Mumbai support desk</span>
                <ArrowUpRight size={15} />
              </div>
            </div>

            <div className="support-point-item">
              <div className="support-card-top">
                <div className="support-icon-box">
                  <Wrench size={22} />
                </div>
                <span className="support-tag-pill">On-site dispatch</span>
              </div>
              <h3 className="support-point-title">Engineers when needed</h3>
              <p className="support-point-text">
                If something can&apos;t be fixed remotely, we send an engineer to your building.
              </p>
              <div className="support-card-footer">
                <span>Direct PDR Videotronics field technicians</span>
                <ArrowUpRight size={15} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          Section 4 — Where we are (Headquarters & Tech Center)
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
                <div className="location-contact-row">
                  <a href="tel:+918108156892" className="location-contact-link">
                    <Phone size={15} />
                    <span>+91 81081 56892</span>
                  </a>
                  <a href="mailto:info@rescotech.com" className="location-contact-link">
                    <Mail size={15} />
                    <span>info@rescotech.com</span>
                  </a>
                </div>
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
              {onNavigateContact && (
                <button
                  type="button"
                  className="btn btn-secondary btn-lg"
                  onClick={onNavigateContact}
                >
                  Contact us
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
