import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';

export default function About() {
  const [visualRef, visualVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();

  return (
    <section className="about" id="about">
      <div className="container">
        <div
          ref={visualRef}
          className={`about-visual scroll-reveal ${visualVisible ? 'is-visible' : ''}`}
        >
          <img
            src="/about-illustration.svg"
            alt="Students collaborating around a shared coding project"
            loading="lazy"
          />
        </div>

        <div
          ref={contentRef}
          className={`about-content scroll-reveal ${contentVisible ? 'is-visible' : ''}`}
        >
          <span className="eyebrow">About Us</span>
          <h2 className="section-heading">
            Practical training, built by people who've shipped real software
          </h2>
          <p>
            We are an India-based technical training company dedicated to helping college
            students become industry-ready software developers. Our programs focus on practical,
            project-based learning instead of only theoretical concepts.
          </p>
          <p>
            Our training is delivered by experienced professionals from leading multinational
            companies (MNCs), ensuring students gain real-world knowledge and industry best
            practices.
          </p>

          <ul className="about-list">
            <li><span className="check">✓</span> Python Programming</li>
            <li><span className="check">✓</span> Full Stack Web Development</li>
            <li><span className="check">✓</span> Artificial Intelligence Development</li>
          </ul>

          <p>
            Students build real-world projects, improve problem-solving skills, and prepare for
            internships and software engineering careers.
          </p>

          <div className="about-actions">
            <a href="#courses" className="btn btn-primary">Explore Our Courses</a>
          </div>
        </div>
      </div>
    </section>
  );
}
