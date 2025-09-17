import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GuidePage.css';

// Feature Card Component
const FeatureCard = ({ icon, title, features, onExplore, cardClass }) => {
  return (
    <div className={`feature-card ${cardClass}`}>
      <div className="card-icon">
        <div className="icon-container">{icon}</div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>

        <ul className="feature-list">
          {features.map((feature, index) => (
            <li key={index} className="feature-item">
              <span className="checkmark">✓</span>
              <span className="feature-text">{feature}</span>
            </li>
          ))}
        </ul>

        <button className="explore-btn" onClick={onExplore}>
          Explore
        </button>
      </div>
    </div>
  );
};

// Icon Components
const CallForHelpIcon = () => (
  <div className="help-icon">
    <div className="phone-container">
      <div className="phone">
        <div className="phone-screen">
          <div className="emergency-symbol">🚨</div>
          <div className="contact-icons">
            <span className="contact-dot"></span>
            <span className="contact-dot"></span>
            <span className="contact-dot"></span>
          </div>
        </div>
      </div>
      <div className="hand">
        <div className="finger"></div>
        <div className="thumb"></div>
      </div>
    </div>
  </div>
);

const DisasterReadyIcon = () => (
  <div className="disaster-ready-icon">
    <div className="city-background">
      <div className="building building-1"></div>
      <div className="building building-2"></div>
      <div className="building building-3"></div>
    </div>
    <div className="shield-container">
      <div className="shield">
        <div className="shield-inner">🛡</div>
      </div>
    </div>
    <div className="location-pin">📍</div>
    <div className="people-icons">
      <span className="person-icon">👤</span>
      <span className="person-icon">👤</span>
    </div>
  </div>
);

const StayUpdatedIcon = () => (
  <div className="stay-updated-icon">
    <div className="person-container">
      <div className="person">
        <div className="person-head"></div>
        <div className="person-body"></div>
        <div className="person-arm"></div>
      </div>
    </div>
    <div className="news-screen">
      <div className="screen-header">
        <div className="screen-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div className="news-content">
        <div className="news-title">BREAKING NEWS</div>
        <div className="news-lines">
          <div className="news-line"></div>
          <div className="news-line short"></div>
          <div className="news-line"></div>
        </div>
      </div>
    </div>
  </div>
);

// Main Guide Component
const GuidePage = () => {
  const navigate = useNavigate();

  const featureData = [
    {
      id: 'call-for-help',
      icon: <CallForHelpIcon />,
      title: 'Call For Help',
      features: [
        'Urgent help allows you to share your location with NGOs or police',
        'Through help form you can explain your problem in detail and soon someone from NGO/Police will get in touch',
        'Live location sharing and getting in contact with a volunteer/police.'
      ],
      cardClass: 'help-card'
    },
    {
      id: 'disaster-ready',
      icon: <DisasterReadyIcon />,
      title: 'Be Always Disaster-Ready',
      features: [
        'See important SOS tweets/breaking news trending on Social media',
        'Learn evacuation/precautionary DO\'s & DONOT\'s from our AI-BOT',
        'Learn about previous list of disasters in India from PREVIOUS DISASTER tab'
      ],
      cardClass: 'ready-card'
    },
    
  ];

  const handleExplore = (featureId) => {
    switch (featureId) {
      case 'call-for-help':
        navigate('/reporting'); // goes to reporting page
        break;
      case 'disaster-ready':
        navigate('/preparedness'); // goes to preparedness page
        break;
      case 'stay-updated':
        navigate('/aifeatures'); // you can later link this to a "bulletin" page
        break;
      default:
        break;
    }
  };

  return (
    <div className="guide-page">
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">Guide to Samudra-Setu</h1>
          <p className="page-subtitle">Let us give a road-map to our services</p>
        </div>

        <div className="features-grid">
          {featureData.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              features={feature.features}
              cardClass={feature.cardClass}
              onExplore={() => handleExplore(feature.id)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default GuidePage;