// src/App.jsx
import React from 'react';
import './index.css';

// --- Components ---
const Header = () => (
  <div className="header">
    <img src="/profile.jpg" alt="profile" className="profile-pic" />
    <h1>Cyrus Josh  D. Layug</h1>
  </div>
);

const Contact = () => (
  <div className="contact">
    <h2>Contact</h2>
    <p><strong>Address:</strong><br /> 942 Sta. Ursula Betis Guagua Pampanga</p>
    <p><strong>Phone:</strong><br /> 09915405886</p>
    <p><strong>Email:</strong><br /> layugcyrusjoshh@gmail.com</p>
  </div>
);

const Skills = () => (
  <div className="skills">
    <h2>Skills</h2>
    <ul>
      <li>Proficient in Python and C++</li>
      <li>Knowledgeable in HTML, CSS, and JavaScript</li>
      <li>Excellent problem-solving skills</li>
      <li>Basic understanding of Computer Networking</li>
      <li>Experienced with MySQL database design and queries</li>
      <li>Familiar with software development lifecycle</li>
    </ul>
  </div>
);

const Profile = () => (
  <div className="profile">
    <p>
      Motivated and passionate 3rd-year Computer Science student with a strong interest in full-stack web development, networking, and software engineering. Proven ability to learn new technologies quickly and work collaboratively in team environments. Currently seeking internship opportunities to apply academic knowledge in real-world projects.
    </p>
  </div>
);

const Education = () => (
  <div className="education">
    <h2>Education</h2>
    <div>
      <h3><strong>Bachelor of Science in Information Technology</strong></h3>
      <p>University of the Assumption, San Fernando Pampanga</p>
    </div>
  
  </div>
);

const JobEntry = ({ title, from, duration, children }) => (
  <div className="job-entry">
    <div className="job-left">
      <p className="job-from">{from}</p>
      {duration && <p className="job-duration">{duration}</p>}
    </div>
    <div className="job-content">
      <h3>{title}</h3>
      <ul>{children}</ul>
    </div>
  </div>
);

const Experience = () => (
  <div className="certifications">
    <h2>Certifications</h2>
    <JobEntry title="Bootcamp" from="2020 - Current" duration="">
      <li>CCNAII</li>
      <li>Python Basics</li>
      <li>Database</li>
      <li>JavaScript for Beginners</li>
      <li>Microsoft Excel Complete Course</li>
      <li>Ethical Hacking: Hacker Methodology</li>
    </JobEntry>
<JobEntry title="Projects" from="2020 - Current" duration="">
      <li>Resume Website</li>
      <li>Python Snake Game</li>
      <li>My Own Rest API Service</li>
      <li>Login and Registering using React Native</li>
      <li>Backend Web Development using Python</li>
    </JobEntry>

   
  </div>
);

// --- Main App ---
export default function App() {
  return (
    <div className="container">
      <div className="left-column">
        <Header />
        <Contact />
        <Skills />
      </div>
      <div className="right-column">
        <Profile />
        <Education />
        <Experience />
      </div>
    </div>
  );
}
