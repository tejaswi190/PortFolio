import { FaGraduationCap } from 'react-icons/fa';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <p className="section-subtitle">Academic background and qualifications</p>

      <div className="education__card glass-card fade-in">
        <div className="education__icon">
          <FaGraduationCap />
        </div>
        <div className="education__info">
          <h3>Indian Institute of Technology (ISM), Dhanbad</h3>
          <p className="education__degree">
            Bachelor of Technology in Computer Science and Engineering
          </p>
          <div className="education__meta">
            <span className="education__period">Aug 2019 – May 2023</span>
            <span className="education__cgpa">CGPA: 7.82</span>
          </div>
        </div>
      </div>
    </section>
  );
}
