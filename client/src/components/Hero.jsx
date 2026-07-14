import React, { useRef } from 'react';
import Terminal from './Terminal.jsx';

// Max tilt in degrees for the 3D parallax effect on mouse move.
const MAX_TILT = 10;

export default function Hero() {
  const sceneRef = useRef(null);
  const frameRef = useRef(null);

  function handleMouseMove(e) {
    const wrapper = e.currentTarget;
    const scene = sceneRef.current;
    if (!scene) return;

    const rect = wrapper.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0 -> 1
    const y = (e.clientY - rect.top) / rect.height; // 0 -> 1

    const rotateY = (x - 0.5) * MAX_TILT * 2;
    const rotateX = (0.5 - y) * MAX_TILT * 2;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  }

  function handleMouseLeave() {
    const scene = sceneRef.current;
    if (!scene) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    scene.style.transform = 'rotateX(0deg) rotateY(0deg)';
  }

  return (
    <section className="hero" id="home">
      <div className="hero-stars" aria-hidden="true"></div>
      <div className="hero-nebula" aria-hidden="true"></div>

      <div className="container">
        <div className="hero-content">
          <span className="eyebrow eyebrow-light reveal-up">✨ Where Student Dreams Become Dev Careers</span>
          <h1 className="reveal-up delay-1">
            Build Your Tech Career with <span className="highlight">Industry-Led Training</span>
          </h1>
          <p className="reveal-up delay-2">
            Learn Python, Web Development, and AI Development through real-world projects guided
            by experienced trainers from leading MNCs.
          </p>

          <div className="hero-actions reveal-up delay-2">
            <a href="#courses" className="btn btn-primary">Explore Courses</a>
            <a href="#how-it-works" className="btn btn-outline">How It Works</a>
          </div>

          <div className="hero-stats reveal-up delay-3">
            <div><strong>3</strong><span>Career Tracks</span></div>
            <div><strong>MNC</strong><span>Expert Trainers</span></div>
            <div><strong>100%</strong><span>Project-Based</span></div>
          </div>
        </div>

        <div
          className="hero-visual reveal-up delay-2"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="hero-3d-scene" ref={sceneRef}>
            <div className="hero-orbit" aria-hidden="true"></div>
            <Terminal />
            <div className="floating-badge badge-1" style={{ '--z': '90px' }}>
              <span className="dot" style={{ background: '#22D3EE', color: '#22D3EE' }}></span> AI Development
            </div>
            <div className="floating-badge badge-2" style={{ '--z': '70px' }}>
              <span className="dot" style={{ background: '#8B5CF6', color: '#8B5CF6' }}></span> Full Stack
            </div>
            <div className="floating-badge badge-3" style={{ '--z': '110px' }}>
              <span className="dot" style={{ background: '#EC4899', color: '#EC4899' }}></span> Python
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
