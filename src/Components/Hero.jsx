import "../styles/hero.css";


function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container container">
        {/* Hero Content */}
        <div className="hero-content">
          {/* Badge */}
          <span className="hero-badge">IT Enthusiast</span>

          {/* Main Title */}
          <h1 className="hero-title">
            Hi, I'm <span className="hero-name">Venjie Fundal</span>
          </h1>

          {/* Subtitle */}
          <h2 className="hero-subtitle">Web & App Developer</h2>

          {/* Introduction Text */}
          <div className="hero-text">
            <p>
              Hi, I'm Venjie, a third-year IT student with a strong passion for programming and developing innovative technology solutions.  
I specialize in <span className="highlight">Java</span> and <span className="highlight">Web Development</span>, including <span className="highlight">HTML</span>, <span className="highlight">JavaScript</span>, and <span className="highlight">React</span>.

            </p>
            <p>
              I’m excited to share my journey and projects here—welcome to my portfolio!
            </p>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="hero-cta">
            <a href="#projects" className="cta-button primary">View My Work</a>
            <a href="#about" className="cta-button secondary">Learn About Me</a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll-indicator" aria-label="Scroll down indicator">
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
