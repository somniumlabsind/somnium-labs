import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo.svg" alt="Somnium Labs logo" />
            <p>
              Helping college students in India become industry-ready developers through Python,
              Full Stack, and AI Development training led by MNC professionals.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4>Courses</h4>
            <ul>
              <li><a href="#courses">Python Programming</a></li>
              <li><a href="#courses">Full Stack Web Development</a></li>
              <li><a href="#courses">AI Development</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:enquiry.somniumlabs@gmail.com">enquiry.somniumlabs@gmail.com</a></li>
              <li><a href="tel:+918409977787">+91 84099 77787</a></li>
              <li>Cyber City, Gurugram, India</li>
            </ul>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 11-4-.01A2 2 0 016.94 5zM.5 8.5h4V23h-4zM8.5 8.5h3.83v1.98h.05c.53-1 1.85-2.05 3.8-2.05 4.07 0 4.82 2.68 4.82 6.16V23h-4v-6.4c0-1.53-.03-3.5-2.13-3.5-2.14 0-2.47 1.67-2.47 3.4V23h-4z" /></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="4" /><polygon points="10 9 15 12 10 15" fill="currentColor" stroke="none" /></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {year} Somnium Labs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
