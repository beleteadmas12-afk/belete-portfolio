import React from 'react';
import profileImage from './assets/Gemini_Generated_Image_gutiy2gutiy2guti.png'
const AboutPage = () => {
  // const profileImage = require('../assets/images/Gemini_Generated_Image_gutiy2gutiy2guti.png');

  return (
    <div id="about-page" className="page">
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
    </div>
  );
};

export default AboutPage;