import React from 'react';
import './Header.css';

export const Header = () => {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-section">
          <h1 className="site-logo">
            <span className="logo-icon">⚡</span>
            PokéSearch
          </h1>
          <p className="site-tagline">Discover Your Favorite Pokémon</p>
        </div>
        
        <nav className="main-navigation">
          <ul className="nav-menu">
            <li className="nav-item">
              <a href="#home" className="nav-link active">Home</a>
            </li>
            <li className="nav-item">
              <a href="#search" className="nav-link">Search</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">About</a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">Contact</a>
            </li>
          </ul>
          
          <button className="mobile-menu-toggle" aria-label="Toggle mobile menu">
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </nav>
      </div>
    </header>
  );
};