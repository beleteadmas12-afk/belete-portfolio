import React from 'react';

const Header = ({ currentPage, navigateTo, menuOpen, setMenuOpen }) => {
  const navItems = ['home', 'about', 'skills', 'portfolio', 'contact'];

  return (
    <header>
      <div className="logo">
        Beltie <span> Portfolio</span>
      </div>
      
      <button 
        className={`hamburger ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {navItems.map(item => (
          <a
            key={item}
            className={`nav-item ${currentPage === item ? 'active' : ''}`}
            onClick={() => navigateTo(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;