import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";



export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem(
      "portfolio-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setDarkMode((current) => !current);
  };

  return (
      <header className="navbar">
        <div className="nav-container">

          <a href="/" className="logo" onClick={closeMenu}>
            __nirvik<span></span>
          </a>

          <nav id="primary-navigation"
            className={`nav-links ${
              menuOpen ? "active" : ""
            }`}
          >
            <a href="/#home" onClick={closeMenu}>
              Home
            </a>

            <a href="/#about" onClick={closeMenu}>
              About
            </a>

            <a href="/#skills" onClick={closeMenu}>
              Skills
            </a>

            <a
              href="/projects"
              onClick={closeMenu}
            >
              Projects
            </a>

            <a href="/CV.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={closeMenu}>
            CV
            </a>

            <a href="/#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>

          <div className="nav-actions">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                darkMode
                  ? "Light mode"
                  : "Dark mode"
              }
            >
              {darkMode ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}
            </button>

            <a
              href="/#contact"
              className="nav-button"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>

            <button
              className="mobile-menu"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
            >
              {menuOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}
            </button>

          </div>
        </div>
      </header>
  );
}
