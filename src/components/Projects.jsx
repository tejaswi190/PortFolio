import { FaGithub, FaFolder } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: 'Credit Card Fraud Detection',
    description:
      'Machine learning models to detect credit card fraud using Logistic Regression, Decision Trees, Random Forest, and XGBoost. Addressed severe class imbalance (0.172% fraud) with SMOTE and random under-sampling.',
    highlights: [
      { label: 'Accuracy', value: '97.7%' },
      { label: 'Precision', value: '99.1%' },
      { label: 'F1-Score', value: '96.6%' },
    ],
    tags: ['Python', 'XGBoost', 'SMOTE', 'Scikit-learn'],
    supervisor: 'Prof. Gadadhar Sahoo',
  },
  {
    title: 'Amazon Clone',
    description:
      "Full-featured web app replicating Amazon's desktop site with product listing, basket management, and checkout flow. Firebase authentication and Stripe for secure payments.",
    tags: ['React', 'Firebase', 'Stripe', 'JavaScript', 'CSS'],
    github: 'https://github.com/tejaswi190/amazon-clone',
  },
  {
    title: 'Weather Web App',
    description:
      'Responsive weather application allowing users to search for any city and view real-time weather data including temperature, humidity, wind speed, and weather conditions.',
    tags: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'],
    github: 'https://github.com/tejaswi190/weatherapi',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">Things I've built and contributed to</p>

      <div className="projects__grid">
        {projects.map((proj, i) => (
          <div className="glass-card projects__card fade-in" key={i}>
            <div className="projects__card-header">
              <FaFolder className="projects__folder-icon" />
              {proj.github && (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__github-icon"
                  aria-label="View on GitHub"
                >
                  <FaGithub />
                </a>
              )}
            </div>

            <h3>{proj.title}</h3>
            {proj.supervisor && (
              <span className="projects__supervisor">{proj.supervisor}</span>
            )}
            <p className="projects__desc">{proj.description}</p>

            {proj.highlights && (
              <div className="projects__metrics">
                {proj.highlights.map((h, j) => (
                  <div className="projects__metric" key={j}>
                    <span className="projects__metric-value">{h.value}</span>
                    <span className="projects__metric-label">{h.label}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="projects__tags">
              {proj.tags.map((tag) => (
                <span className="projects__tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
