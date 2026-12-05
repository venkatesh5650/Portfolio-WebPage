import { useEffect, useState } from "react";
import { profile } from "../data/profile";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileNav = () => {
    const collapse = document.getElementById("portfolioNavbar");
    if (!collapse || !collapse.classList.contains("show")) return;
    const toggler = document.querySelector(
      '[data-bs-target="#portfolioNavbar"]'
    );
    if (toggler && window.bootstrap?.Collapse) {
      window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    } else {
      collapse.classList.remove("show");
      if (toggler) toggler.setAttribute("aria-expanded", "false");
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg site-navbar sticky-top${
        scrolled ? " is-scrolled" : ""
      }`}
    >
      <div className="container site-nav-inner">
        <a className="navbar-brand logo" href="#hero" onClick={closeMobileNav}>
          Venkatesh<span className="grad">.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNavbar"
          aria-controls="portfolioNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="portfolioNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1 align-items-lg-center">
            <li className="nav-item">
              <a className="nav-link" href="#about" onClick={closeMobileNav}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#skills" onClick={closeMobileNav}>
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#journey" onClick={closeMobileNav}>
                Journey
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects" onClick={closeMobileNav}>
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact" onClick={closeMobileNav}>
                Contact
              </a>
            </li>
            <li className="nav-item ms-lg-2">
              <a className="nav-cta" href={`mailto:${profile.email}`}>
                Say Hello
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
