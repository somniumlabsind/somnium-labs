import React, { useState } from 'react';
import { ToastProvider } from './hooks/useToast.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import CareerRoadmap from './components/CareerRoadmap.jsx';
import Courses from './components/Courses.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ChatBubble from './components/ChatBubble.jsx';

export default function App() {
  // Tracks the last course a student wanted to enroll in / ask about (from the
  // course detail modal's "Enroll / Ask a Question" button) so Contact can
  // prefill its message field. The key increments so the effect in Contact
  // re-fires even if the same course is picked twice in a row.
  const [prefill, setPrefill] = useState({ course: '', key: 0 });

  function handleEnroll(courseTitle) {
    setPrefill((prev) => ({ course: courseTitle, key: prev.key + 1 }));
  }

  return (
    <ToastProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CareerRoadmap />
        <Courses onEnroll={handleEnroll} />
        <Testimonials />
        <FAQ />
        <Contact prefillCourse={prefill.course} prefillKey={prefill.key} />
      </main>
      <Footer />
      <ChatBubble />
    </ToastProvider>
  );
}
