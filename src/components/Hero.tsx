import { ArrowDown } from 'lucide-react';
import './Hero.css';
import myPhoto from './MyPhoto.jpg'; // Import your photo

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Tappita Sai Lahari</span>
          </h1>
          <p className="hero-subtitle">
            Full Stack Developer | Problem Solver | Tech Enthusiast
          </p>
          <p className="hero-description">
            Turning ideas into impactful digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="https://drive.google.com/file/d/1QvK4khJ-DtpoID9BAUjw574REQf3vLP1/view?usp=sharing" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              View Resume
            </a>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Get in Touch
            </button>
          </div>
        </div>
        <div className="hero-image-container">
          <img src={myPhoto} alt="Tappita Sai Lahari" className="hero-photo" />
        </div>
      </div>

      <button className="scroll-indicator" onClick={() => scrollToSection('about')} aria-label="Scroll to about">
        <ArrowDown size={24} />
      </button>
    </section>
  );
}