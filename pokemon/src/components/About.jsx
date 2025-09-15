import React from 'react';
import './About.css';

export const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">
            About <span className="gradient-text">PokéSearch</span>
          </h2>
          <p className="about-subtitle">
            Your ultimate companion for exploring the wonderful world of Pokémon
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3 className="feature-title">Instant Search</h3>
              <p className="feature-description">
                Search for any Pokémon by name and get detailed information instantly. 
                Our fast search system helps you find your favorite Pokémon in seconds.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Detailed Stats</h3>
              <p className="feature-description">
                View comprehensive information including type, height, weight, base experience, 
                and abilities for every Pokémon in our database.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">Beautiful Design</h3>
              <p className="feature-description">
                Enjoy a modern, responsive interface with smooth animations and 
                an intuitive user experience across all devices.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-description">
                Built with modern web technologies for optimal performance and 
                lightning-fast loading times.
              </p>
            </div>
          </div>
          
          <div className="about-info">
            <div className="info-card">
              <h3 className="info-title">How It Works</h3>
              <div className="steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <p className="step-text">Enter a Pokémon name in the search box</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p className="step-text">Click the search button or press Enter</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p className="step-text">View detailed information and stats</p>
                </div>
              </div>
            </div>
            
            <div className="info-card">
              <h3 className="info-title">Data Source</h3>
              <p className="info-description">
                All Pokémon data is sourced from the comprehensive 
                <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer" className="api-link">
                  PokéAPI
                </a>, 
                ensuring accurate and up-to-date information for all your favorite Pokémon.
              </p>
              
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Pokémon</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">18</span>
                  <span className="stat-label">Types</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">∞</span>
                  <span className="stat-label">Possibilities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};