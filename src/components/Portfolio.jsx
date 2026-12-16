import { useEffect, useRef } from 'react';
import About from './About';
import Contact from './Contact';
import Experience from './Experience';
import Hero from './Hero';
import Navbar from './Navbar';
import Projects from './Projects';

export default function Portfolio() {
  const waveRef = useRef(null);
  const introRef = useRef(null);

  useEffect(() => {
    const wave = waveRef.current;
    const intro = introRef.current;
    let dimAt;

    function updateWave() {
      const progress = Math.min(1, Math.max(0, window.scrollY / dimAt));
      wave.style.opacity = String(1 - 0.62 * progress);
    }

    function measureIntro() {
      dimAt = Math.max(1, intro.getBoundingClientRect().bottom + window.scrollY - 80);
      updateWave();
    }

    measureIntro();
    const observer = new ResizeObserver(measureIntro);
    observer.observe(intro);
    window.addEventListener('scroll', updateWave, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateWave);
    };
  }, []);

  return (
    <div className="page" id="top">
      <div className="page-wave" ref={waveRef} aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero ref={introRef} />
        <Experience />
        <Projects />
        <About />
      </main>
      <Contact />
    </div>
  );
}
