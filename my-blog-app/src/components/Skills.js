import React from 'react';
import '../styles/main.css';

const Skills = () => {
  const dummySkills = [
    { id: 1, name: "HTML5", icon: "fab fa-html5" },
    { id: 2, name: "CSS3", icon: "fab fa-css3-alt" },
    { id: 3, name: "JavaScript", icon: "fab fa-js" },
    { id: 4, name: "React", icon: "fab fa-react" },
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2>Öğrendiğim Diller ve Teknolojiler</h2>
        <div className="skills-list">
          {dummySkills.map(skill => (
            <div key={skill.id} className="skill-card">
              <i className={skill.icon}></i>
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;