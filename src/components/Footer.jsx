import React from 'react';
import RescoLogo from './RescoLogo';

export default function Footer({ setActivePage }) {
  const handleNav = (page) => {
    setActivePage(page);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top Logo */}
        <div className="footer-top-logo" style={{ marginBottom: 32 }}>
          <RescoLogo theme="light" height={28} />
        </div>

        {/* Columns */}
        <div className="footer-columns">
          {/* Column 1: Menu links */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('home')}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('robots')}>
                  The Robots
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('solutions')}>
                  Solutions
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('about')}>
                  About
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('contact')}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Legal */}
          <div>
            <h4 className="footer-col-title">Legal</h4>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('privacy')}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={() => handleNav('terms')}>
                  Terms
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Block */}
          <div>
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact-block">
              <strong>PDR Videotronics (India) Private Limited</strong>
              99 Old Prabhadevi Road, Mumbai 400 025<br />
              Phone: <a href="tel:+918108156892" className="footer-link">+91 81081 56892</a><br />
              Email: <a href="mailto:info@rescotech.com" className="footer-link">info@rescotech.com</a>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="footer-bottom-line">
          © 2026 PDR Videotronics (India) Private Limited. RESCO is a brand of PDR Videotronics (India) Private Limited.
        </div>
      </div>
    </footer>
  );
}
