import React from 'react';

const SkillPage = () => {
  const skills = [
    { name: 'HTML5', icon: 'html5', percent: '90%', color: 'html' },
    { name: 'CSS3', icon: 'css3-alt', percent: '85%', color: 'css' },
    { name: 'JavaScript', icon: 'js', percent: '80%', color: 'js' },
    { name: 'React.js', icon: 'react', percent: '75%', color: 'react' },
    { name: 'Node.js', icon: 'node', percent: '70%', color: 'node' },
    { name: 'PHP', icon: 'php', percent: '65%', color: 'php' }
  ];

  return (
    <div id="skills-page" className="page">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className={`skill-icon ${skill.color}`}>
                <i className={`fab fa-${skill.icon}`}></i>
              </div>
              <div className="skill-name">{skill.name}</div>
              <span className="skill-percent">{skill.percent}</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: skill.percent }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillPage;