import React from 'react';
import { useNavigate } from 'react-router-dom';
import './homepage.css';

// Hero Section Component with Ocean Background
const HeroSection = () => {
  const navigate = useNavigate();

  const buttons = [
    { 
      text: 'Get Started', 
      action: () => navigate('/guide'),
      id: 'get-started'
    },
    { 
      text: 'Urgent Help', 
      action: () => navigate('/help'),
      id: 'urgent-help'
    },
    { 
      text: 'Nasa Prediction', 
      action: () => alert('NASA Prediction coming soon!'),
      id: 'nasa-prediction'
    }
  ];

  return (
    <section className="hero-section">
      <div className="hero-background">
        <img src="/ocean-coast-aerial.jpg" alt="Indian Coastline" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">
          Disaster Management<br />
          with <span className="brand-highlight">Samudra-Setu.</span>
        </h1>
        <p className="hero-subtitle">
          Disasters don't wait but with <strong>Samudra-Setu</strong>, you'll always be one step ahead.
        </p>
        
        <div className="action-buttons">
          {buttons.map((button, index) => (
            <button 
              key={index} 
              className="action-btn"
              onClick={button.action}
              id={button.id}
            >
              {button.text}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// Statistics Section Component
const StatisticsSection = () => {
  const stats = [
    {
      id: 'injured',
      icon: '👤',
      number: '162',
      label: 'Injured',
      color: '#ffeaa7'
    },
    {
      id: 'deaths',
      icon: '📍',
      number: '45',
      label: 'Deaths',
      color: '#fab1a0'
    },
    {
      id: 'evacuated',
      icon: '🏠',
      number: '94',
      label: 'Evacuated',
      color: '#fd79a8'
    }
  ];

  return (
    <section className="statistics-section">
      <div className="stats-container">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div 
              className="stat-icon"
              style={{ backgroundColor: stat.color }}
            >
              {stat.icon}
            </div>
            <div className="stat-content">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Main HomePage Component
const HomePage = () => {
  return (
    <div className="homepage">
      <main className="main-content">
        <HeroSection />
        <StatisticsSection />
      </main>
    </div>
  );
};

export default HomePage;
