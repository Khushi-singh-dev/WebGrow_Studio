
import { Code2, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">

        {/* Brand Logo */}
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Code2 size={23} strokeWidth={2.3} />
          </span>

          <span className="logo-text">
            WebGrow<span>Studio</span>
          </span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Navigation Links */}
        <div
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#portfolio" onClick={closeMenu}>
            Portfolio
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk
            <ArrowUpRight size={17} />
          </a>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
