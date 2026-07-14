import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';

const STEPS = [
  {
    title: 'Pick a Track',
    desc: 'Choose Python, Full Stack, or AI Development based on the career you want.'
  },
  {
    title: 'Learn by Building',
    desc: 'Attend live sessions with MNC trainers and build real projects, not just watch videos.'
  },
  {
    title: 'Get Reviewed',
    desc: 'Get your code reviewed and your doubts cleared by mentors who work in the industry.'
  },
  {
    title: 'Go Job-Ready',
    desc: 'Walk away with a certificate, a portfolio, and interview-ready confidence.'
  }
];

export default function CareerRoadmap() {
  const [headRef, headVisible] = useScrollReveal();

  return (
    <section className="roadmap" id="how-it-works">
      <div className="container">
        <div ref={headRef} className={`section-head scroll-reveal ${headVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">How It Works</span>
          <h2 className="section-heading">From "I want to code" to job-ready — in four steps</h2>
          <p className="section-sub">No confusing self-paced maze. Just a clear path from day one to your first project.</p>
        </div>

        <div className="roadmap-track">
          {STEPS.map((step, i) => (
            <RoadmapStep key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoadmapStep({ step, index }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`roadmap-step scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="step-num">{index + 1}</div>
      <h3>{step.title}</h3>
      <p>{step.desc}</p>
    </div>
  );
}
