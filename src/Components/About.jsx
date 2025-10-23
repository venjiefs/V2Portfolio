import React, { useEffect } from "react";
import image from "../assets/Venjie.png";
import "../styles/about.css";
import "../styles/base.css";

function About() {
  // ✅ Optional: Scroll animation setup
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up, .slide-in-left, .slide-in-right");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section fade-up">
      {/* 🔹 Animated Background Particles */}
      <div className="about-particles"></div>

      <div className="about-container container">
        {/* ==============================
             LEFT — PROFILE IMAGE
        ============================== */}
        <div className="about-left-section slide-in-left">
          <div className="image-wrapper">
            <img
              className="about-img"
              src={image}
              alt="Venjie Fundal portrait"
              loading="lazy"
            />
            <div className="image-decoration"></div>
          </div>
        </div>

        {/* ==============================
             RIGHT — TEXT & EDUCATION
        ============================== */}
        <div className="about-right-section slide-in-right">
          {/* ── Intro Section ─────────────────────────── */}
          <header className="about-content fade-up">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Venjie Fundal</h2>
            <p className="about-text">
              A <strong>3rd-year IT student</strong> passionate about{" "}
              <span className="highlight">web development</span> and
              problem-solving. I enjoy building interactive web applications
              and exploring new technologies.
            </p>
            <p className="about-text">
              Currently, I actively seek hands-on experience through personal
              projects, coding challenges, and collaborations — always pushing
              myself to learn and adapt in this fast-evolving field. My goal is
              to blend logic and creativity to develop efficient, real-world
              applications that make an impact.
            </p>
          </header>

          {/* ── Education Section ───────────────────────── */}
          <section className="education-section fade-up">
            <h3 className="education-title">🎓 Education</h3>
            <ul className="education-list">
              <li className="education-item">
                <span className="highlight">
                  Bachelor of Science in Information Technology (BSIT)
                </span>
              </li>
              <li className="education-item">
                <span className="highlight">Western Institute of Technology</span>
                , Iloilo, Philippines (2023 - 2027 [Expected])
              </li>
              <li className="education-item">
                <span className="highlight">Relevant Courses:</span> Integrative
                Programming, Data Science, Networking
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export default About;
