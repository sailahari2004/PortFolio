import { Code2, Server, Cloud, CircleDashed } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      icon: <Cloud size={32} />,
      title: 'Languages',
      skills: [
        { name: 'C', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'Data Structures', level: 78 }
      ]
    },
    {
      icon: <Code2 size={32} />,
      title: 'Frontend',
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 80 },
        { name: 'JavaScript', level: 75 },
        { name: 'React', level: 80 }
      ]
    },
    {
      icon: <Server size={32} />,
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 65 },
        { name: 'Express.js', level: 60 },
        { name: 'MongoDB', level: 70 },
        { name: 'PHP', level: 70 }
      ]
    },
    {
      icon: <CircleDashed size={32} />,
      title: 'Core',
      skills: [
        { name: 'DSA', level: 75 },
        { name: 'DBMS', level: 80 },
        { name: 'OOPs', level: 60 },
        
      ]
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <span className="skill-name">
                      {skill.name} 
                    </span>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
