import { useEffect, useState, useRef } from 'react';
import { FaCode, FaServer, FaDatabase } from 'react-icons/fa';
import './About.css';

const highlights = [
  {
    icon: <FaServer />,
    title: 'Backend Engineering',
    text: 'Scalable microservices with Java, Spring Boot, and event-driven architectures using Apache Kafka.',
  },
  {
    icon: <FaCode />,
    title: 'Frontend Development',
    text: 'Dynamic, responsive interfaces with React.js, JavaScript, and modern component frameworks.',
  },
  {
    icon: <FaDatabase />,
    title: 'Data & Infrastructure',
    text: 'Database design (MySQL, PostgreSQL, Oracle), containerization with Docker & Kubernetes, CI/CD.',
  },
];

const stats = [
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 3, suffix: '+', label: 'Projects Delivered' },
  { value: 10, suffix: '+', label: 'Technologies' },
  { value: 1065, suffix: '', label: 'JEE Mains AIR' },
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="about__stat-value">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <p className="section-subtitle">
        Passionate about building reliable, high-performance systems at scale
      </p>

      <div className="about__intro fade-in">
        <p>
          I'm a <strong>Software Engineer</strong> at Jio Platforms Limited, where I build and
          maintain scalable payment infrastructure serving millions of users. With a B.Tech in
          Computer Science from <strong>IIT (ISM) Dhanbad</strong>, I bring a strong foundation in
          algorithms, system design, and modern development practices. I'm driven by clean
          architecture, performance optimization, and continuous growth.
        </p>
      </div>

      <div className="about__stats fade-in">
        {stats.map((stat, i) => (
          <div className="about__stat" key={i}>
            <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            <span className="about__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="about__grid">
        {highlights.map((item, i) => (
          <div className="glass-card about__card fade-in" key={i}>
            <div className="about__icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
