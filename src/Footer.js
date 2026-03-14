import React from 'react';

const Footer = ({ navigateTo }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-container">
        {/* ABOUT SECTION */}
        <div className="footer-about">
          <h2>Belete Admas</h2>
          <p>
            Passionate Web Developer specializing in modern web technologies 
            including HTML, CSS, JavaScript, React, Node.js, and PHP. 
            I build responsive and interactive web applications.
          </p>
        </div>

        {/* QUICK LINKS SECTION */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            {['home', 'about', 'skills', 'portfolio', 'contact'].map(item => (
              <li key={item}>
                <a onClick={() => navigateTo(item)}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL SECTION */}
        <div className="footer-social">
          <h3>Follow Me</h3>
          <div className="social-icons">
            <a href="https://t.me/beleteadmas" target="_blank" rel="noopener noreferrer" className="telegram">
              <i className="fab fa-telegram"></i>
            </a>
            <a href="https://github.com/beleteadmas" target="_blank" rel="noopener noreferrer" className="github">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com/in/beleteadmas" target="_blank" rel="noopener noreferrer" className="linkedin">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://youtube.com/@beleteadmas" target="_blank" rel="noopener noreferrer" className="youtube">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://facebook.com/beleteadmas" target="_blank" rel="noopener noreferrer" className="facebook">
              <i className="fab fa-facebook"></i>
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© {currentYear} Belete Admas | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;