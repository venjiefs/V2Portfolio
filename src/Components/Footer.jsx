import React from "react";
import githubLogo from "../assets/github-logo.png";
import facebookLogo from "../assets/facebook-logo.png";
import "../styles/footer.css";
import "../styles/base.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="footer-section fade-up">
      <div className="footer-container container">
        {/* ===============================
             LEFT SECTION — Branding + Socials
        =============================== */}
        <div className="footer-left slide-in-left">
          <div className="footer-brand">
            <h2 className="footer-name">Venjie Fundal</h2>
            <p className="footer-tagline">Fullstack Developer</p>
          </div>

          {/* ── Social Media Links ─────────────────────────── */}
          <nav className="footer-socials" aria-label="Social Links">
            <ul className="social-list">
              <li>
                <a
                  href="https://web.facebook.com/venjie.fundal.2024/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <img
                    src={facebookLogo}
                    alt="Facebook logo"
                    className="footer-social-img"
                    loading="lazy"
                  />
                  <span className="sr-only">Facebook profile</span>
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/venjiefs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <img
                    src={githubLogo}
                    alt="GitHub logo"
                    className="footer-social-img"
                    loading="lazy"
                  />
                  <span className="sr-only">GitHub profile</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* ===============================
             RIGHT SECTION — Quick Links
        =============================== */}
        <div className="footer-right slide-in-right">
          <nav className="footer-quick-links" aria-label="Quick Links">
            <h3 className="quick-link-title">Quick Links</h3>
            <ul className="quick-link-container">
              <li><a href="#hero" className="quick-link">Back to Top</a></li>
              <li><a href="#about" className="quick-link">About</a></li>
              <li><a href="#skills" className="quick-link">Skills</a></li> {/* ✅ Added Skills link */}
              <li><a href="#tech" className="quick-link">Tech Stack</a></li>
              <li><a href="#projects" className="quick-link">Projects</a></li>
              <li><a href="#contact" className="quick-link">Contact</a></li>
            </ul>
          </nav>
        </div>
      </div>

      {/* ===============================
           FOOTER BOTTOM — COPYRIGHT
      =============================== */}
      <div className="footer-bottom fade-up">
        <p className="footer-copy">
          &copy; {currentYear} <strong>Venjie Fundal</strong>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
