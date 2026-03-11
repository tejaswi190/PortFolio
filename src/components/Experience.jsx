import { FaBriefcase } from 'react-icons/fa';
import './Experience.css';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Jio Platforms Limited',
    period: 'August 2023 – Present',
    type: 'Full-time',
    points: [
      'Develop and maintain scalable backend services for JioOnePay using Java, Spring Boot, Microservices, and Kafka for event-driven architecture.',
      'Integrate multiple payment gateways supporting UPI, cards, net banking, reward points, and Autopay for seamless and secure transactions.',
      'Write unit and integration tests with Mockito & JUnit, ensuring code quality. Enhance performance via JMeter testing and Resilience4j fault-tolerance.',
      'Led successful database migration from Oracle to MySQL, improving performance and scalability.',
      'Deploy services in Docker & Kubernetes with CI/CD pipelines, collaborating in an Agile/Scrum setup.',
    ],
    tags: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Docker', 'Kubernetes'],
  },
  {
    role: 'Data Science Intern',
    company: 'Digit Insurance',
    period: 'May 2022 – July 2022',
    type: 'Internship',
    points: [
      'Developed interactive visualizations using Qlik Sense to analyze travel-related data patterns and trends.',
      'Created comprehensive reports and dashboards using Qlik Sense (BNF code) and NPrinting with HTML/CSS for customized formatting.',
    ],
    tags: ['Qlik Sense', 'Data Visualization', 'HTML/CSS', 'NPrinting'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <p className="section-subtitle">My professional journey and contributions</p>

      <div className="timeline">
        {experiences.map((exp, i) => (
          <div className="timeline__item fade-in" key={i}>
            <div className="timeline__dot">
              <FaBriefcase />
            </div>
            <div className="glass-card timeline__card">
              <div className="timeline__header">
                <div className="timeline__title-row">
                  <h3>{exp.role}</h3>
                  <span className="timeline__type">{exp.type}</span>
                </div>
                <span className="timeline__company">{exp.company}</span>
                <span className="timeline__period">{exp.period}</span>
              </div>
              <ul className="timeline__points">
                {exp.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
              <div className="timeline__tags">
                {exp.tags.map((tag) => (
                  <span className="timeline__tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
