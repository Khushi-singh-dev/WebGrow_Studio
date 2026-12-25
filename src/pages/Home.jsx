
import "./Home.css";

function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-container">

          {/* Left Content */}
          <div className="hero-content">
            <span className="hero-tag">
              <span className="tag-dot"></span>
              YOUR DIGITAL GROWTH PARTNER
            </span>

            <h1>
              We Build Digital
              <br />
              Experiences That
              <br />
              <span>Grow Businesses.</span>
            </h1>

            <p className="hero-description">
              From stunning websites to powerful digital experiences,
              we help businesses build their online presence and turn
              ideas into reality.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                Start Your Project
                <span>↗</span>
              </a>

              <a href="#portfolio" className="secondary-btn">
                Explore Our Work
                <span>→</span>
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">✓</div>
              <p>
                Modern Design <span>•</span> Responsive Development
              </p>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="visual-card">
              <div className="visual-topbar">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span className="preview-label">LIVE PREVIEW</span>
              </div>

              <div className="preview-content">
                <div className="preview-navbar">
                  <div className="preview-logo">W.</div>
                  <div className="preview-links">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <div className="preview-hero">
                  <span className="preview-small-text">
                    DIGITAL EXCELLENCE
                  </span>

                  <div className="preview-heading">
                    Build Your
                    <br />
                    <span>Online Future.</span>
                  </div>

                  <div className="preview-line"></div>
                  <div className="preview-line short"></div>

                  <div className="preview-button"></div>
                </div>

                <div className="preview-bottom">
                  <div>
                    <strong>01</strong>
                    <span>Design</span>
                  </div>
                  <div>
                    <strong>02</strong>
                    <span>Develop</span>
                  </div>
                  <div>
                    <strong>03</strong>
                    <span>Launch</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Creative Design</strong>
                <small>Made to stand out</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-check">✓</span>
              <div>
                <strong>100% Responsive</strong>
                <small>Every screen, every time</small>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="hero-stats">
          <div className="stat-item">
            <h3>Modern</h3>
            <p>Design Approach</p>
          </div>

          <div className="stat-item">
            <h3>Responsive</h3>
            <p>Across All Devices</p>
          </div>

          <div className="stat-item">
            <h3>Reliable</h3>
            <p>Development</p>
          </div>

          <div className="stat-item">
            <h3>Client First</h3>
            <p>Our Priority</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
