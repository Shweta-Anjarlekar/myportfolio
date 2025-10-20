import React from "react";
import "./Skills.css";

const Skills = () => {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Bootstrap"];

  return (
    <section id="skills" className="skills-section">
      <h2>Skills</h2>
      <div className="skills-container">
        {skills.map((s, index) => (
          <div className="skill-box" key={index}>{s}</div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
