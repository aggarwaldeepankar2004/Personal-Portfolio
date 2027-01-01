import { Header } from './app/components/Header';
import { Hero } from './app/components/Hero';
import { About } from './app/components/About';
import { Projects } from './app/components/Projects';
import { Skills } from './app/components/Skills';
import { Contact } from './app/components/Contact';
import { Footer } from './app/components/Footer';
import { Experience } from './app/components/Experience';
import { Achievements } from './app/components/Achievements';
import { Education } from './app/components/Education';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}
