import React from "react";
import "./Projects.css";

const Projects = () => {
  const projects = [
    { title: "Quiz Website", desc: "A personal website built with Javascript." },
    { title: "Cosmetic Store Website", desc: "An online store UI built with HTML, CSS." },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>
      <div className="projects-container">
        {projects.map((p, index) => (
          <div className="project-card" key={index}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
