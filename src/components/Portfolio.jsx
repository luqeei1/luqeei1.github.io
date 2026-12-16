import About from './About';
import Contact from './Contact';
import Experience from './Experience';
import Hero from './Hero';
import Navbar from './Navbar';
import Projects from './Projects';

export default function Portfolio() {
  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <About />
      </main>
      <Contact />
    </div>
  );
}
