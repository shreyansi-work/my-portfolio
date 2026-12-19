import { usePageMeta } from '../lib/seo';
import Hero from '../sections/Hero';
import Marquee from '../components/Marquee';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Work from '../sections/Work';
import Achievements from '../sections/Achievements';
import Experience from '../sections/Experience';
import LeetCode from '../sections/LeetCode';
import Education from '../sections/Education';
import Contact from '../sections/Contact';

const title = 'Shreyansi Ariwala — AI Full-Stack Developer';
const description =
  'Portfolio of Shreyansi Ariwala, an AI Full-Stack Developer with 5 years of experience building web, mobile and desktop products with React, Node.js, Python, RAG and agentic AI. Based in Surat, India.';

export default function Home() {
  usePageMeta(title, description);

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Work />
      <Achievements />
      <Experience />
      <LeetCode />
      <Education />
      <Contact />
    </>
  );
}
