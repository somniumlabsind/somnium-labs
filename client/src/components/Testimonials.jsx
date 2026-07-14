import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';

const TESTIMONIALS = [
  {
    name: 'Ananya R.',
    role: 'Full Stack Track, 3rd Year CSE',
    initials: 'AR',
    color: '#6366F1',
    quote: 'I went from barely knowing HTML to deploying my own MERN app in 4 months. The code reviews from mentors made the biggest difference.'
  },
  {
    name: 'Rohit K.',
    role: 'AI Development Track, Graduate',
    initials: 'RK',
    color: '#8B5CF6',
    quote: 'The projects felt like real work, not assignments. I walked into my internship interview already knowing how to talk about my own AI project.'
  },
  {
    name: 'Sneha P.',
    role: 'Python Programming Track, 2nd Year IT',
    initials: 'SP',
    color: '#22D3EE',
    quote: 'I liked that trainers were actual working professionals. They explained not just "how" but "why" companies do things a certain way.'
  }
];

export default function Testimonials() {
  const [headRef, headVisible] = useScrollReveal();

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div ref={headRef} className={`section-head scroll-reveal ${headVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Student Stories</span>
          <h2 className="section-heading">Don't just take our word for it</h2>
          <p className="section-sub">A few notes from students who've been through our programs.</p>
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>

        <p className="testimonial-disclaimer">
          Illustrative student profiles shown for demonstration — replace with real stories from your alumni.
        </p>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`testimonial-card scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="testimonial-stars" aria-hidden="true">★★★★★</div>
      <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="testimonial-person">
        <div className="testimonial-avatar" style={{ background: testimonial.color }}>
          {testimonial.initials}
        </div>
        <div>
          <h4>{testimonial.name}</h4>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </div>
  );
}
