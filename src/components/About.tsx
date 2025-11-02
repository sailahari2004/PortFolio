import { Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import './About.css';
import MyPhoto1 from './MyPhoto1.jpg'; // <-- make sure this path is correct

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap size={24} />,
      title: 'Gate 2025 Qualified',
      description: 'Rank: 20150'
    },
    {
      icon: <Award size={24} />,
      title: 'Merit Scholarship',
      description: 'Top 5% academic excellence'
    },
    {
      icon: <Briefcase size={24} />,
      title: 'Cloud Intern',
      description: 'HashTek Solutions'
    },
    
    {
      icon: <Code size={24} />,
      title: 'Multiple Certificates',
      description: 'Coursera, LetsUpgrade'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Get to know me better</p>

        <div className="about-content">
          <div className="about-image">
            <div className="image-wrapper">
              <img src={MyPhoto1} alt="Tappita Sai Lahari" className="about-photo" />
            </div>
          </div>

          <div className="about-text">
            <p className="about-description">
              I'm a 4th-year B.Tech student passionate about building scalable and interactive
              web applications. I've developed multiple projects and continuously
              explore full stack development and modern technologies.
            </p>

            <p className="about-description">
              With hands-on experience in full-stack development, I've worked on projects
              ranging from e-commerce platforms to automation systems. My goal is to create
              solutions that make a real difference while continuously learning and growing
              as a developer.
            </p>

            <div className="highlights-grid">
              {highlights.map((item, index) => (
                <div key={index} className="highlight-card">
                  <div className="highlight-icon">{item.icon}</div>
                  <h3 className="highlight-title">{item.title}</h3>
                  <p className="highlight-description">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
