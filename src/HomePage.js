import React from 'react';
import HeroSection from './HeroSection';
import profileImage from './assets/Gemini_Generated_Image_gutiy2gutiy2guti.png'

const HomePage = ({ navigateTo }) => {
  // Import image
  // const profileImage = require('../assets/images/Gemini_Generated_Image_gutiy2gutiy2guti.png');

  return (
    <div id="home-page" className="page active">
      {/* Home Section */}
      <HeroSection navigateTo={navigateTo} />

      {/* About Section */}
      <section id="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Hello, I'm <span>Belete Admas</span></h3>
              <p>I'm a <strong>3rd Year Computer Science Student</strong> passionate about Web Development. I create responsive websites, solve programming challenges, and explore modern technologies.</p>
              <div className="about-info">
                <p><strong>University Level:</strong> 3rd Year</p>
                <p><strong>Field:</strong> Computer Science</p>
                <p><strong>Location:</strong> Gonder, Ethiopia</p>
                <p><strong>Skills:</strong> HTML, CSS, JavaScript, PHP, React.js, Node.js</p>
              </div>
            </div>
            <div className="about-image">
              <img src={profileImage} alt="Belete Admas" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills-section">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-container">
          {[
            { name: 'HTML5', icon: 'html5', percent: '90%', color: 'html' },
            { name: 'CSS3', icon: 'css3-alt', percent: '85%', color: 'css' },
            { name: 'JavaScript', icon: 'js', percent: '80%', color: 'js' },
            { name: 'React.js', icon: 'react', percent: '75%', color: 'react' },
            { name: 'Node.js', icon: 'node', percent: '70%', color: 'node' },
            { name: 'PHP', icon: 'php', percent: '65%', color: 'php' }
          ].map((skill, index) => (
            <div key={index} className="skill-item">
              <div className={`skill-icon ${skill.color}`}>
                <i className={`fab fa-${skill.icon}`}></i>
              </div>
              <div className="skill-name">{skill.name}</div>
              <span className="skill-percent">{skill.percent}</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: skill.percent }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio-section">
        <h2 className="section-title">My Projects</h2>
        <div className="portfolio-grid">
          {[1, 2, 3].map(num => (
            <div key={num} className="project">
              <img src={profileImage} alt={`Project ${num}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section">
        <h2 className="section-title">Contact Me</h2>
        <form action="send_message.php" method="POST" className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="3" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
        
        <div id="direct-contact-section">
          <h2 className="section-title">Direct Contact</h2>      
          <div className="feature-card">
            <h1>Get In Touch</h1>
            <h3>Belete Admas</h3>
            <p><strong>Phone:</strong> <a href="tel:+251929552386">+251-929-552-386</a></p>
            <p><strong>Email:</strong> <a href="mailto:beleteadmas12@gmail.com">beleteadmas12@gmail.com</a></p>
            <p><strong>Location:</strong> Gonder, Ethiopia</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;