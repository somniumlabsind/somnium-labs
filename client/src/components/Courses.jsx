import React, { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';
import CourseDetailModal from './CourseDetailModal.jsx';

const COURSES = [
  {
    id: 'python',
    title: 'Python Programming',
    description: 'Master core to advanced Python with hands-on projects and industry-style assignments.',
    tags: ['Beginner to Advanced', 'Projects', 'Industry Assignments'],
    duration: '8 Weeks',
    mode: 'Online + Live',
    level: 'Beginner Friendly',
    prerequisites: 'No prior coding experience required — we start from the fundamentals and build up.',
    certificate: 'Industry-recognized certificate of completion, plus a portfolio of 3+ real projects you can show recruiters.',
    curriculum: [
      'Python fundamentals: syntax, data types, control flow',
      'Functions, modules, and object-oriented programming',
      'Working with files, APIs, and databases',
      'Data structures & problem solving for interviews',
      'Capstone project built with an industry mentor'
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a5 5 0 00-5 5v2h5v1H5a3 3 0 00-3 3v3a3 3 0 003 3h2v-3a3 3 0 013-3h5a3 3 0 003-3V7a5 5 0 00-5-5h-1z" />
        <circle cx="9" cy="5" r=".6" fill="currentColor" />
        <circle cx="15" cy="19" r=".6" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'webdev',
    title: 'Full Stack Web Development',
    description: 'Go from HTML fundamentals to building and deploying full production-grade web apps.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
    duration: '16 Weeks',
    mode: 'Online + Live',
    level: 'Beginner to Job-Ready',
    prerequisites: 'Basic computer literacy. Prior HTML/CSS exposure helps but isn\u2019t required.',
    certificate: 'Full Stack Developer certificate + a deployed capstone app for your resume and LinkedIn.',
    curriculum: [
      'HTML5, CSS3, and modern responsive design',
      'JavaScript (ES6+) and DOM programming',
      'React: components, hooks, and state management',
      'Node.js, Express.js, and REST API design',
      'MongoDB, authentication, and deployment (MERN capstone)'
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="8 6 3 12 8 18" />
        <polyline points="16 6 21 12 16 18" />
      </svg>
    )
  },
  {
    id: 'ai',
    title: 'AI Development',
    description: 'Build real AI-powered products using ML, deep learning, generative AI, and modern AI APIs.',
    tags: ['Python', 'Machine Learning', 'Deep Learning', 'Generative AI', 'AI APIs', 'AI Projects'],
    duration: '12 Weeks',
    mode: 'Online + Live',
    level: 'Intermediate',
    prerequisites: 'Basic Python knowledge recommended (our Python Programming course is a great warm-up).',
    certificate: 'AI Development certificate + a deployed AI project (e.g. a chatbot or image classifier) for your portfolio.',
    curriculum: [
      'Python for data science: NumPy, Pandas, visualization',
      'Machine learning fundamentals & scikit-learn',
      'Deep learning basics with neural networks',
      'Generative AI and working with modern AI APIs',
      'Capstone: build and deploy your own AI-powered app'
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M12 7v5m0 0l-6 5m6-5l6 5" />
      </svg>
    )
  }
];

function CourseCard({ course, onLearnMore }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <article ref={ref} className={`course-card scroll-reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="course-icon" aria-hidden="true">{course.icon}</div>
      <h3>{course.title}</h3>
      <p className="course-desc">{course.description}</p>
      <div className="course-tags">
        {course.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <button className="btn btn-outline" onClick={() => onLearnMore(course)}>
        Learn More
      </button>
    </article>
  );
}

export default function Courses({ onEnroll }) {
  const [headRef, headVisible] = useScrollReveal();
  const [activeCourse, setActiveCourse] = useState(null);

  function handleEnrollFromModal(courseTitle) {
    setActiveCourse(null);
    onEnroll(courseTitle);
  }

  return (
    <section className="courses" id="courses">
      <div className="container">
        <div ref={headRef} className={`section-head scroll-reveal ${headVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Courses</span>
          <h2 className="section-heading">Three tracks. One goal: job-ready skills.</h2>
          <p className="section-sub">
            Every program is built around real projects and code reviews from trainers currently
            working in the industry. Tap a course to see the full curriculum.
          </p>
        </div>

        <div className="course-grid">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} onLearnMore={setActiveCourse} />
          ))}
        </div>
      </div>

      <CourseDetailModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onEnroll={handleEnrollFromModal}
      />
    </section>
  );
}
