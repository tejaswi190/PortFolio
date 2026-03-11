import { FaCode, FaTools } from 'react-icons/fa';
import './Skills.css';

const skillCategories = [
  {
    icon: <FaCode />,
    category: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'MySQL', 'PostgreSQL', 'HTML/CSS', 'JavaScript'],
  },
  {
    icon: <FaTools />,
    category: 'Frameworks & Tools',
    skills: [
      'React.js',
      'Spring Boot',
      'Resilience4j',
      'Apache Kafka',
      'Apache ZooKeeper',
      'Bootstrap',
      'Material UI',
      'Git',
      'Docker',
      'Kubernetes',
      'Qlik Sense',
      'JUnit',
      'Mockito',
      'JMeter',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>
      <p className="section-subtitle">Technologies and tools I work with</p>

      <div className="skills__grid">
        {skillCategories.map((cat, i) => (
          <div className="glass-card skills__card fade-in" key={i}>
            <div className="skills__card-header">
              <div className="skills__card-icon">{cat.icon}</div>
              <h3>{cat.category}</h3>
            </div>
            <div className="skills__pills">
              {cat.skills.map((skill, j) => (
                <span
                  className="skills__pill"
                  key={skill}
                  style={{ animationDelay: `${j * 0.05}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
