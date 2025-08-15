
import React, { useEffect } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Contact from '../components/Contact';

const Index = () => {
  useEffect(() => {
    // Enhanced scroll animations with smooth fade-up effects
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate text elements first
          const textElements = entry.target.querySelectorAll('.animate-fade-up');
          textElements.forEach((element, index) => {
            setTimeout(() => {
              element.classList.add('visible');
            }, index * 150);
          });

          // Animate cards with stagger effect
          const cards = entry.target.querySelectorAll('.stagger-animate');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, 300 + index * 200);
          });
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>
    </div>
  );
};

export default Index;
