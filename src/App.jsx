import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Education from "./components/Education";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import WorkExperience from "./components/WorkExperience";



function App() {
  return (
    <div>

      <Navbar />
      <Home />
      <Education />
      <Certifications />
      <WorkExperience />
      <About />
      <Skills />
      <Projects />
      <Contact />

    </div>
  );
}

export default App;
