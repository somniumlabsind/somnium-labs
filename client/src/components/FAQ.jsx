import React, { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';

const FAQS = [
  {
    q: 'Do I need any prior coding experience?',
    a: 'No — the Python Programming and Full Stack tracks start from the fundamentals. The AI Development track recommends basic Python knowledge, which you can pick up in our Python course first.'
  },
  {
    q: 'Are classes live or pre-recorded?',
    a: 'Both. You get live sessions with trainers so you can ask questions in real time, plus recordings you can revisit anytime.'
  },
  {
    q: 'Will I get a certificate?',
    a: 'Yes, every track ends with an industry-recognized certificate of completion, along with a portfolio of real projects you can show recruiters.'
  },
  {
    q: 'Do you help with placements or internships?',
    a: 'We help you get job-ready with resume-worthy projects, mock interviews, and guidance from trainers who work at MNCs — so you walk into interviews prepared.'
  },
  {
    q: 'What if I fall behind or miss a class?',
    a: 'All live sessions are recorded, and mentors are available to help you catch up. Learning at your own pace alongside the live schedule is completely fine.'
  },
  {
    q: 'Can I switch tracks after enrolling?',
    a: 'Yes — reach out to your program advisor within the first two weeks and we\u2019ll help you switch to a track that fits better.'
  }
];

function FaqItem({ item, isOpen, onToggle }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`faq-item scroll-reveal ${isVisible ? 'is-visible' : ''} ${isOpen ? 'is-open' : ''}`}>
      <button
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span>{item.q}</span>
        <span className="plus" aria-hidden="true">+</span>
      </button>
      <div className="faq-answer">
        <p>{item.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [headRef, headVisible] = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div ref={headRef} className={`section-head scroll-reveal ${headVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">FAQs</span>
          <h2 className="section-heading">Questions students usually ask</h2>
          <p className="section-sub">Still curious about something else? Just reach out via the contact form below.</p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
