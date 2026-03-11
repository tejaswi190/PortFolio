import { FaEnvelope, FaPhone, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import './Contact.css';

const links = [
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'tejaswi1910@gmail.com',
    href: 'mailto:tejaswi1910@gmail.com',
  },
  {
    icon: <FaPhone />,
    label: 'Phone',
    value: '+91 8106923397',
    href: 'tel:+918106923397',
  },
  {
    icon: <FaLinkedinIn />,
    label: 'LinkedIn',
    value: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/tejaswi-arvapalli-32630a209/',
    external: true,
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'github.com/tejaswi190',
    href: 'https://github.com/tejaswi190',
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2 className="section-title">Get In Touch</h2>
      <p className="section-subtitle">
        Interested in working together? Let's connect.
      </p>

      <div className="contact__cta-wrapper fade-in">
        <a href="mailto:tejaswi1910@gmail.com" className="contact__cta-button">
          Say Hello
        </a>
      </div>

      <div className="contact__links fade-in">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            className="contact__link glass-card"
          >
            <div className="contact__link-icon">{link.icon}</div>
            <span className="contact__link-label">{link.label}</span>
            <span className="contact__link-value">{link.value}</span>
          </a>
        ))}
      </div>

      <footer className="contact__footer">
        <div className="contact__footer-links">
          <a href="https://www.linkedin.com/in/tejaswi-arvapalli-32630a209/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          <a href="https://github.com/tejaswi190" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="mailto:tejaswi1910@gmail.com"><FaEnvelope /></a>
        </div>
        <p>
          Designed &amp; built by <strong>Tejaswi Arvapalli</strong>
        </p>
        <p className="contact__footer-year">&copy; {new Date().getFullYear()}</p>
      </footer>
    </section>
  );
}
