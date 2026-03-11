import { FaTrophy, FaMedal, FaStar } from 'react-icons/fa';
import './Achievements.css';

const achievements = [
  {
    icon: <FaTrophy />,
    exam: 'JEE Mains 2019',
    rank: 'AIR 1,065',
    extra: '99.49 Percentile',
    description: 'Among 11+ lakh candidates nationwide',
  },
  {
    icon: <FaMedal />,
    exam: 'JEE Advanced 2019',
    rank: 'AIR 2,089',
    extra: null,
    description: 'Secured admission to IIT (ISM) Dhanbad',
  },
  {
    icon: <FaStar />,
    exam: 'TS EAMCET 2019',
    rank: 'Rank 829',
    extra: null,
    description: 'State-level engineering entrance',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <h2 className="section-title">Achievements</h2>
      <p className="section-subtitle">Competitive exam rankings and milestones</p>

      <div className="achievements__grid">
        {achievements.map((a, i) => (
          <div className="glass-card achievements__card fade-in" key={i}>
            <div className="achievements__icon">{a.icon}</div>
            <span className="achievements__exam">{a.exam}</span>
            <div className="achievements__rank">{a.rank}</div>
            {a.extra && <span className="achievements__extra">{a.extra}</span>}
            <p className="achievements__desc">{a.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
