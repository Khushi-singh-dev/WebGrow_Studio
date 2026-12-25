
import {
  Code2,
  ArrowUp,
  ArrowUpRight,
  Mail
} from "lucide-react";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <div className="footer-logo-icon">
              <Code2 size={25} />
            </div>

            <span>
              WebGrow <strong>Studio</strong>
            </span>
          </a>

          <p>
            Building modern digital experiences
            that help businesses grow, connect
            and stand out online.
          </p>

          <a href="#contact" className="footer-cta">
            Start a Project
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Services */}

        <div className="footer-links">

          <h3>Services</h3>

          <a href="#services">Business Websites</a>
          <a href="#services">E-commerce Websites</a>
          <a href="#services">Landing Pages</a>
          <a href="#services">Web Applications</a>

        </div>

        {/* Contact CTA */}

        <div className="footer-contact">

          <h3>Have a Project?</h3>

          <p>
            Have an idea you'd like to bring to life?
            Share it through the project enquiry form.
          </p>

          <a href="#contact" className="footer-contact-link">
            <Mail size={17} />
            Get in Touch
          </a>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="footer-bottom">

        <p>
          © {currentYear} WebGrow Studio.
          All rights reserved.
        </p>

        <span className="footer-made">
          Designed with purpose. Built with care.
        </span>

        <a
          href="#home"
          className="footer-top-button"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={20} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;
