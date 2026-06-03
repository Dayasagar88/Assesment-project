import { useEffect, useState } from "react";


function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <a href="#" className="navbar__logo">Elementum</a>
      <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
        {["Home", "Studio", "Services", "Contact", "FAQs"].map((item) => (
          <li key={item}>
            <a href="#" onClick={() => setMenuOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>
      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}

export default Navbar;