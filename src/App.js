import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './Heder';
import Footer from './Footer';
import HeroSection from './HeroSection';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import SkillPage from './SkillPage';
import PortfolioPage from './PortfolioPage';
import ContactPage from './ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle page navigation
  const navigateTo = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Small delay to ensure page renders before scrolling
      setTimeout(() => {
        const section = document.getElementById(page + '-section');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.nav-links') && !event.target.closest('.hamburger')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Toggle body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [menuOpen]);

  return (
    <div className="App">
      <Header 
        currentPage={currentPage}
        navigateTo={navigateTo}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      
      {/* Show HomePage by default (contains all sections) */}
      <HomePage navigateTo={navigateTo} />
      
      {/* Individual pages are hidden - HomePage shows all sections */}
      <div style={{ display: 'none' }}>
        <AboutPage />
        <SkillPage />
        <PortfolioPage />
        <ContactPage />
      </div>
      
      <Footer navigateTo={navigateTo} />
    </div>
  );
}

export default App;