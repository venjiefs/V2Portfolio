import React from "react";

// Import Styles
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/skills.css";   
import "./styles/tech.css";
import "./styles/projects.css";
import "./styles/contact.css";
import "./styles/footer.css";

// Import Components
import Header from "./Components/Header.jsx";
import Hero from "./Components/Hero.jsx";
import About from "./Components/About.jsx";
import Skills from "./Components/Skills.jsx";   
import Tech from "./Components/Tech.jsx";
import Projects from "./Components/Projects.jsx";
import Contact from "./Components/Contact.jsx"; 

import Footer from "./Components/Footer.jsx";

function App() {
  return (
    <div className="body">
      <Header />
      <Hero />
      <About />
      <Skills />     
      <Tech />
      <Projects />
      <Contact/>
      <Footer />
    </div>
  );
}

export default App;
