import { useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './motion';
import Nav from './Nav';
import Hero from './Hero';
import Projects from './Projects';
import Experience from './Experience';
import BeyondCode from './BeyondCode';
import Contact from './Contact';
import Footer from './Footer';
import Marquee from './Marquee';
import AIWorkflow from './AIWorkflow';

function App() {
  const scrollTo = useCallback((id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    // Leave room for the sticky nav
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <ScrollProgress />
      <Nav onScrollTo={scrollTo} />
      <main>
        <section id="hero">
          <Hero onScrollTo={scrollTo} />
        </section>
        <Marquee items={['Kotlin Multiplatform', 'Jetpack Compose', 'SQLDelight', 'Clean Architecture', 'Android', 'iOS', 'Desktop', 'Gradle', 'Design Systems', 'AI-Assisted Development']} />
        <section id="projects" className="section">
          <Projects />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="ai" className="section">
          <AIWorkflow />
        </section>
        <section id="beyond" className="section">
          <BeyondCode />
        </section>
        <Marquee reverse items={["Let's build something that scales", 'Open to conversations', 'Compile once, run everywhere']} />
        <section id="contact" className="contact">
          <Contact />
        </section>
      </main>
      <Footer onTop={() => scrollTo('hero')} />
    </MotionConfig>
  );
}

export default App;
