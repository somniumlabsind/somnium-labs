import React, { useEffect } from 'react';

export default function CourseDetailModal({ course, onClose, onEnroll }) {
  const isOpen = Boolean(course);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!course) return null;

  return (
    <div
      className={`modal-overlay ${isOpen ? 'is-open' : ''}`}
      style={{ display: isOpen ? 'flex' : 'none' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal modal-lg" role="dialog" aria-modal="true" aria-labelledby="courseModalTitle">
        <button className="modal-close" aria-label="Close dialog" onClick={onClose}>&times;</button>

        <div className="course-modal-head">
          <div className="course-icon" aria-hidden="true">{course.icon}</div>
          <h3 id="courseModalTitle">{course.title}</h3>
          <p>{course.description}</p>
        </div>

        <div className="course-modal-body">
          <div className="course-modal-meta">
            <div><strong>{course.duration}</strong><span>Duration</span></div>
            <div><strong>{course.mode}</strong><span>Mode</span></div>
            <div><strong>{course.level}</strong><span>Level</span></div>
          </div>

          <h4>What You'll Learn</h4>
          <ul className="curriculum-list">
            {course.curriculum.map((item, i) => (
              <li key={item}>
                <span className="num">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h4>Prerequisites</h4>
          <p style={{ color: 'var(--color-ink-soft)', fontSize: 14.5 }}>{course.prerequisites}</p>

          <h4>Certificate</h4>
          <p style={{ color: 'var(--color-ink-soft)', fontSize: 14.5 }}>{course.certificate}</p>
        </div>

        <div className="course-modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Maybe Later</button>
          <button className="btn btn-primary" onClick={() => onEnroll(course.title)}>Enroll / Ask a Question</button>
        </div>
      </div>
    </div>
  );
}
