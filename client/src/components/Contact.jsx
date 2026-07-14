import React, { useEffect, useRef, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal.js';
import { useToast } from '../hooks/useToast.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-\s()]{7,15}$/;

const initialForm = { name: '', email: '', phone: '', college: '', message: '' };

export default function Contact({ prefillCourse, prefillKey }) {
  const [formRef, formVisible] = useScrollReveal();
  const [infoRef, infoVisible] = useScrollReveal();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nameInputRef = useRef(null);
  const { showToast } = useToast();

  // When a "Learn More" button is clicked on a course card, prefill the
  // message field (if empty) and bring the visitor down to the form.
  useEffect(() => {
    if (!prefillKey) return;
    setForm((prev) => ({
      ...prev,
      message: prev.message || `Hi, I'd like to know more about the ${prefillCourse} program.`
    }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    nameInputRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillKey]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email.';
    if (!PHONE_RE.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (form.college.trim().length < 2) next.college = 'Please enter your college name.';
    if (form.message.trim().length < 10) next.message = 'Message should be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatusMessage('');
    setStatusType('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          college: form.college.trim(),
          message: form.message.trim()
        })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage(data.message);
        setStatusType('success');
        showToast({ type: 'success', title: 'Message sent', message: data.message });
        setForm(initialForm);
        setErrors({});
      } else {
        if (Array.isArray(data.errors)) {
          const fieldErrors = {};
          data.errors.forEach((err) => { fieldErrors[err.field] = err.message; });
          setErrors(fieldErrors);
        }
        const message = data.message || 'Please correct the errors and try again.';
        setStatusMessage(message);
        setStatusType('error');
        showToast({ type: 'error', title: 'Could not send message', message });
      }
    } catch (err) {
      setStatusMessage('Network error. Please try again later.');
      setStatusType('error');
      showToast({ type: 'error', title: 'Network error', message: 'Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div ref={formRef} className={`contact-form-wrap scroll-reveal ${formVisible ? 'is-visible' : ''}`}>
          <div className="section-head" style={{ textAlign: 'left', marginBottom: 32 }}>
            <span className="eyebrow">Contact</span>
            <h2 className="section-heading">Have a question? Let's talk.</h2>
            <p className="section-sub">
              Fill in the form and our program advisors will reach out within 1–2 business days.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="name">Name</label>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <div className="field-error">{errors.name}</div>
              </div>
              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <div className="field-error">{errors.email}</div>
              </div>
            </div>

            <div className="form-row">
              <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
                <div className="field-error">{errors.phone}</div>
              </div>
              <div className={`field ${errors.college ? 'has-error' : ''}`}>
                <label htmlFor="college">College Name</label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  autoComplete="organization"
                  value={form.college}
                  onChange={handleChange}
                  required
                />
                <div className="field-error">{errors.college}</div>
              </div>
            </div>

            <div className={`field ${errors.message ? 'has-error' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
              <div className="field-error">{errors.message}</div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </button>
            <div className={`form-status ${statusType}`} role="status" aria-live="polite">
              {statusMessage}
            </div>
          </form>
        </div>

        <div ref={infoRef} className={`contact-info scroll-reveal ${infoVisible ? 'is-visible' : ''}`}>
          <div className="info-card">
            <div className="info-item">
              <span className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
              </span>
              <div>
                <h4>Email</h4>
                <a href="mailto:enquiry.somniumlabs@gmail.com">enquiry.somniumlabs@gmail.com</a>
              </div>
            </div>
            <div className="info-item">
              <span className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.11 4.18 2 2 0 014.1 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.32 1.85.55 2.81.68A2 2 0 0122 16.92z" />
                </svg>
              </span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+918409977787">+91 84099 77787</a>
              </div>
            </div>
            <div className="info-item">
              <span className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <h4>Office</h4>
                <p>Cyber City, Gurugram, Haryana, India</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h4 style={{ marginBottom: 16 }}>Follow Us</h4>
            <div className="social-row">
              <a href="#" aria-label="Follow us on LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 11-4-.01A2 2 0 016.94 5zM.5 8.5h4V23h-4zM8.5 8.5h3.83v1.98h.05c.53-1 1.85-2.05 3.8-2.05 4.07 0 4.82 2.68 4.82 6.16V23h-4v-6.4c0-1.53-.03-3.5-2.13-3.5-2.14 0-2.47 1.67-2.47 3.4V23h-4z" /></svg>
              </a>
              <a href="#" aria-label="Follow us on Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
              </a>
              <a href="#" aria-label="Follow us on YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="4" /><polygon points="10 9 15 12 10 15" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href="#" aria-label="Follow us on Twitter / X">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5 22H1.8l7.7-8.8L1 2h6.7l4.7 6.3z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
