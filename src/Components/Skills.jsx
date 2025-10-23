import React from "react";
import "../styles/skills.css";

function Skills() {
  const skills = [
    {
      name: "HTML",
      desc: "I build clean and semantic web structures for better accessibility.",
      icon: "💻",
    },
    {
      name: "CSS",
      desc: "I create responsive, stylish layouts with animations and gradients.",
      icon: "🎨",
    },
    {
      name: "JavaScript",
      desc: "I make websites dynamic and interactive with powerful logic.",
      icon: "⚡",
    },
    {
      name: "React",
      desc: "I build modern, component-based UIs with smooth user experiences.",
      icon: "⚛️",
    },
    {
      name: "Node.js",
      desc: "I work with backend APIs and manage data efficiently.",
      icon: "🧠",
    },
    {
      name: "Git & GitHub",
      desc: "I manage projects and collaborate effectively using version control.",
      icon: "🌐",
    },
  ];

  return (
    <section id="skills">
      <div className="skills-container">
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>
        <p className="skills-intro">
          These are the tools and technologies I use to bring ideas to life on the web.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-desc">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
