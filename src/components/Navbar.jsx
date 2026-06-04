import { useState, useEffect } from "react";
import "../styles/navbar.css";

const links = ["Home", "Studio", "Services", "Contact", "FAQs"];

export default function Navbar({ isLightMode, setIsLightMode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <span className="navbar__logo">Elementum</span>

      <ul className="navbar__links">
        {links.map(l => (
          <li key={l}><a href="#">{l}</a></li>
        ))}
      </ul>

      <div className="navbar__right">
        <button 
          className="navbar__theme-toggle"
          onClick={() => setIsLightMode(!isLightMode)}
        >
          <span className="theme-icon">{isLightMode ? "🌙" : "☀️"}</span>
          <span className="theme-text">{isLightMode ? "Dark" : "Light"}</span>
        </button>
        <button className="navbar__hamburger" aria-label="Menu">
          <span className="line"></span>
          <span className="line"></span>
        </button>
      </div>
    </nav>
  );
}
