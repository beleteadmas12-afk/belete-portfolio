import React, { useState, useEffect } from 'react';

const HeroSection = ({ navigateTo }) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  
  const texts = ['Belete Admas'];
  const period = 2000;

  useEffect(() => {
    let timer;
    
    const handleTyping = () => {
      const i = loopNum % texts.length;
      const fullText = texts[i];

      if (isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        setTypingSpeed(100);
      } else {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), period);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(150);
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed, texts]);

  return (
    <section id="home-section">
      <div className="hero">
        <div className="hero-text">
          <div className="greeting">Hello, I am</div>
          <h1>
            <span className="typing">{displayText}</span>
            <span className="cursor">|</span>
          </h1>
          <p>3rd Year Computer Science Student</p>
          <div className="hero-buttons">
            <button className="btn" onClick={() => navigateTo('portfolio')}>
              View My Work
            </button>
            <button className="btn" onClick={() => navigateTo('contact')}>
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;