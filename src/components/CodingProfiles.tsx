
import "./CodingProfiles.css";
import { Laptop, Code, BookOpen } from "lucide-react";

export default function CodingProfiles() {
  const profiles = [
    {
      name: "CodeChef",
      description: "Competitive programming challenges and contests.",
      icon: <Laptop className="coding-icon" />,
      link: "https://www.codechef.com/users/sailahari_2004",
    },
    {
      name: "LeetCode",
      description: "Practice Data Structures and Algorithms problems.",
      icon: <Code className="coding-icon" />,
      link: "https://leetcode.com/u/Sailahari_2004/",
    },
    {
      name: "GeeksforGeeks",
      description: "Hands-on coding and interview preparation resources.",
      icon: <BookOpen className="coding-icon" />,
      link: "https://www.geeksforgeeks.org/user/tappitasaile43w/",
    },
  ];

  return (
    <section id="codingprofiles" className="coding-profiles">
      <div className="container">
        <h2 className="section-title">Coding Profiles</h2>
        <p className="section-subtitle">Where I practice and sharpen my skills</p>

        <div className="coding-grid">
          {profiles.map((profile, index) => (
            <a
              key={index}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="coding-card"
            >
              {profile.icon}
              <h3 className="coding-title">{profile.name}</h3>
              <p className="coding-description">{profile.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

