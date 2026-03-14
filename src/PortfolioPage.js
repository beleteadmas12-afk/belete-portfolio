import React from 'react';
import profileImage from './assets/Gemini_Generated_Image_gutiy2gutiy2guti.png'

const PortfolioPage = () => {
  // const profileImage = require('./assets/images/Gemini_Generated_Image_gutiy2gutiy2guti.png');

  return (
    <div id="portfolio-page" className="page">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="portfolio-grid">
          {[1, 2, 3, 4, 5, 6].map(num => (
            <div key={num} className="project">
              <img src={profileImage} alt={`Project ${num}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;