import { Award, BookOpen, Trophy, Code, Medal, BookCheck } from 'lucide-react';
import './Achievements.css';

export default function Achievements() {
  const achievements = [
    {
      icon: <Medal size={32} />,
      title: 'Gate 2025 Qualified',
      organization: 'IIT Rurkee',
      description: 'Rank: 20150',
      year: '2025'
    },
    {
      icon: <Trophy size={32} />,
      title: 'Merit Scholarship',
      organization: 'College',
      description: 'Top 5% academic excellence award',
      year: '2023-2024'
    },
    {
      icon: <Award size={32} />,
      title: 'AWS Academy Cloud Foundations',
      organization: 'Amazon Web Services',
      description: 'AWS Graduate Badge for completing Cloud Foundations course',
      year: '2024'
    },
    {
      icon: <Code size={32} />,
      title: 'Java Programming Certification',
      organization: 'University of California, San Diego (Coursera)',
      description: 'Object-Oriented Programming in Java specialization',
      year: '2024'
    },
    {
      icon: <BookOpen size={32} />,
      title: 'HTML & CSS Bootcamp',
      organization: 'LetsUpgrade',
      description: 'Comprehensive frontend development bootcamp certification',
      year: '2023'
    },
    {
      icon: <BookCheck size={32} />,
      title: 'HTML & CSS Bootcamp',
      organization: 'LetsUpgrade',
      description: 'Comprehensive frontend development bootcamp certification',
      year: '2023'
    },
    
  ];

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <h2 className="section-title">Achievements & Certifications</h2>
        <p className="section-subtitle">Recognition and accomplishments</p>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-icon-wrapper">
                <div className="achievement-icon">{achievement.icon}</div>
              </div>

              <div className="achievement-content">
                <div className="achievement-year">{achievement.year}</div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-organization">{achievement.organization}</p>
                <p className="achievement-description">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
