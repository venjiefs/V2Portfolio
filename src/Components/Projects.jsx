import succorSample from "../assets/succor.png";
import todosSample from "../assets/todos.png";
import challenge1Sample from "../assets/UIchallenge1.png";
import challenge2sample from "../assets/matetracker.png";
import emergencySample from "../assets/emergo.png"; // 🔹 Add your image here
import "../styles/projects.css";
import "../styles/base.css";

/* --- Single Project Card Component --- */
function ProjectCard({ image, alt, title, description, role, tags, demoUrl, codeUrl }) {
  return (
    <div className="project-card">
      {/* Project Image */}
      <div className="project-img-container">
        <img className="project-img" src={image} alt={alt} />
        <div className="project-img-overlay">
          <span className="project-badge">{role}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>

        {/* Tags */}
        <div className="project-tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="project-actions">
          <a 
            href={demoUrl} 
            className="project-btn btn-primary" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label={`Live demo of ${title}`}
          >
            Live Demo
          </a>
          {codeUrl && (
            <a 
              href={codeUrl} 
              className="project-btn btn-outline" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label={`Source code of ${title}`}
            >
              View Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* --- Projects Section --- */
function Projects() {
  const projects = [
    {
      image: succorSample,
      alt: "Succor Game",
      title: "Succor",
      description: "A website that can help your future.",
      role: "UI/UX Designer",
      tags: ["Java", "Spring Boot", "WebSocket"],
      demoUrl: "https://www.figma.com/design/hV2AFXr9V9IM6huJhyaBYA/Succor?m=auto&t=QXM8F7MpMJCUIquN-6",
      codeUrl: null
    },
    {
      image: todosSample,
      alt: "Awesome Todos App",
      title: "Awesome Todos",
      description: "A simple and intuitive web app for managing your daily tasks.",
      role: "Fullstack Developer",
      tags: ["React", "Node.js", "MongoDB"],
      demoUrl: "https://awesometodoappvenj.onrender.com",
      codeUrl: "https://github.com/yourusername/awesome-todos"
    },
    {
      image: challenge1Sample,
      alt: "Figma Prototype Challenge 1",
      title: "UI Challenge #1",
      description: "A creative UI/UX design built in Figma to enhance layout and visual design skills.",
      role: "UI/UX Designer",
      tags: ["Figma", "UI Design", "Prototyping"],
      demoUrl: "https://www.figma.com/design/NBZ27WYeBKQ12LMU5rNA8O/VenjieFundal_UIChallenge1?node-id=2-103&t=jMRZeGVCziUULdhw-1",
      codeUrl: null
    },
    {
      image: challenge2sample,
      alt: "Figma Prototype Challenge 2",
      title: "UI Challenge #2",
      description: "An interactive prototype designed in Figma showcasing UI/UX ideas.",
      role: "UI/UX Designer",
      tags: ["Figma", "Prototyping", "Design"],
      demoUrl: "https://www.figma.com/proto/KDYFXo6TNgJ8vrKgyXSzzc/Untitled?node-id=0-1&t=XN5fCgd9Wr1jNT6o-1",
      codeUrl: null
    },
    {
      image: emergencySample,
      alt: "Emergency Call UI Prototype",
      title: "EmerGo",
      description: "Emergo is an emergency response app designed to provide fast, reliable access to help during critical situations. It connects users to nearby responders and essential services with just a few taps.",
      role: "UI/UX Designer",
      tags: ["Figma", "Prototyping", "Accessibility", "Mobile UI"],
      demoUrl: "https://www.figma.com/proto/K0IurhbIFm1u8aljUeozdH/Emergency-Call?node-id=1704-12737&t=nhimqLQBBPTcmTWm-1",
      codeUrl: null
    }
  ];

  return (
    <section id="projects">
      {/* Decorative Elements */}
      <div className="projects-decoration decoration-1"></div>
      <div className="projects-decoration decoration-2"></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Here are some of my recent works that showcase my skills and creativity
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-container">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
