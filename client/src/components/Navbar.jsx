import React, { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#courses', label: 'Courses' },
  { href: '#contact', label: 'Contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);

      let currentId = 'home';
      NAV_LINKS.forEach(({ href }) => {
        const id = href.slice(1);
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 120) {
          currentId = id;
        }
      });
      setActiveId(currentId);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#home" className="nav-logo" aria-label="Somnium Labs home">
          <img src="/logo.svg" alt="Somnium Labs logo" />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeId === link.href.slice(1) ? 'active' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a href="#contact" className="btn btn-outline">Talk to Us</a>
          <a href="#courses" className="btn btn-primary">Explore Courses</a>
        </div>

        <button
          className={`hamburger ${isMenuOpen ? 'is-active' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobileMenu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      <div className={`mobile-menu ${isMenuOpen ? 'is-open' : ''}`} id="mobileMenu">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#courses" className="btn btn-primary btn-block" onClick={closeMenu}>
          Explore Courses
        </a>
      </div>
    </header>
  );
}
