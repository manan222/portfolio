import Navbar from "../components/layout/Navbar";
import ScrollProgress from "../components/animations/ScrollProgress";
import BackToTop from "../components/animations/BackToTop";
import Hero from "../sections/Hero/Hero";
import Experience from "../sections/Experience/Experience";
import Skills from "../sections/Skills/Skills";
import Projects from "../sections/Projects/Projects";
import Contact from "../sections/Contact/Contact";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
      <BackToTop />
    </>
  );
}
