import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Skills } from "./components/Skills/Skills";
import { Experience } from "./components/Experience/Experience";
import { Projects } from "./components/Projects/Projects";
import { SystemThinking } from "./components/SystemThinking/SystemThinking";
import { OpenSource } from "./components/OpenSource/OpenSource";
import { Education } from "./components/Research/Education";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <SystemThinking />
        <OpenSource />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
