import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CommunityBulletin.css';

// Header Component
const Header = () => {
  const navigate = useNavigate();
  const location = window.location.pathname;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Community Bulletin', path: '/community' },
    { name: 'Previous Disasters', path: '/disasters' },
    { name: 'AI Chat', path: '/ai-chat' },
    { name: 'HelpForm', path: '/help' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <div className="flame-icon">🔥</div>
          </div>
        </div>
        <nav className="navigation">
          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li key={index} className="nav-item">
                <button
                  onClick={() => navigate(item.path)}
                  className={`nav-link ${location === item.path ? 'active' : ''}`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="auth-buttons">
          <button className="sign-in-btn">Sign In</button>
          <button className="sign-up-btn">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

// Live Alert Banner Component
const LiveAlertBanner = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'critical',
      message: 'High wave warning issued for Chennai and Puducherry coasts. Avoid beach activities.',
      location: 'Chennai, Puducherry',
      time: '2 min ago',
      isActive: true
    },
    {
      id: 2,
      type: 'warning',
      message: 'Storm surge expected along Goa coastline. Fishermen advised to return to harbor.',
      location: 'Goa',
      time: '15 min ago',
      isActive: true
    }
  ]);

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return '#dc3545';
      case 'warning': return '#fd7e14';
      case 'info': return '#17a2b8';
      default: return '#6c757d';
    }
  };

  return (
    <div className="live-alert-banner">
      <div className="alert-header">
        <h3>🚨 Live Alerts</h3>
        <div className="live-indicator">
          <div className="pulse-dot"></div>
          <span>LIVE</span>
        </div>
      </div>
      <div className="alerts-carousel">
        {alerts.map(alert => (
          <div 
            key={alert.id} 
            className={`alert-item ${alert.type}`}
            style={{ '--alert-color': getAlertColor(alert.type) }}
          >
            <div className="alert-icon">
              {alert.type === 'critical' && '🔴'}
              {alert.type === 'warning' && '🟠'}
              {alert.type === 'info' && '🔵'}
            </div>
            <div className="alert-content">
              <div className="alert-message">{alert.message}</div>
              <div className="alert-metadata">
                <span className="alert-location">📍 {alert.location}</span>
                <span className="alert-time">⏰ {alert.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bulletin Filter Component
const BulletinFilters = ({ activeFilter, setActiveFilter, searchTerm, setSearchTerm }) => {
  const filters = [
    { id: 'all', name: 'All Posts', icon: '📋', count: 156 },
    { id: 'alerts', name: 'Safety Alerts', icon: '🚨', count: 23 },
    { id: 'updates', name: 'Weather Updates', icon: '🌊', count: 45 },
    { id: 'community', name: 'Community News', icon: '👥', count: 67 },
    { id: 'tips', name: 'Safety Tips', icon: '💡', count: 21 }
  ];

  return (
    <div className="bulletin-filters">
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search bulletins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
      </div>
      
      <div className="filter-tabs">
        {filters.map(filter => (
          <button
            key={filter.id}
            className={`filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            <span className="filter-icon">{filter.icon}</span>
            <span className="filter-name">{filter.name}</span>
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Bulletin Post Component
const BulletinPost = ({ post }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);

  const getPostTypeColor = (type) => {
    switch (type) {
      case 'alert': return '#dc3545';
      case 'update': return '#007bff';
      case 'community': return '#28a745';
      case 'tip': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.preview,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bulletin-post">
      <div className="post-header">
        <div className="post-meta">
          <div 
            className="post-type-badge"
            style={{ backgroundColor: getPostTypeColor(post.type) }}
          >
            {post.typeIcon} {post.typeName}
          </div>
          <div className="post-source">
            <img src={post.authorAvatar} alt="Author" className="author-avatar" />
            <div className="source-info">
              <span className="source-name">{post.source}</span>
              <span className="post-time">{post.timestamp}</span>
            </div>
          </div>
        </div>
        {post.priority === 'high' && <div className="priority-badge">HIGH PRIORITY</div>}
      </div>

      <div className="post-content">
        <h3 className="post-title">{post.title}</h3>
        <div className="post-location">
          <span className="location-icon">📍</span>
          <span>{post.location}</span>
        </div>
        
        <div className="post-text">
          <p>{isExpanded ? post.fullContent : post.preview}</p>
          {post.fullContent.length > post.preview.length && (
            <button 
              className="expand-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Show Less' : 'Read More'}
            </button>
          )}
        </div>

        {post.images && post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((image, index) => (
              <img key={index} src={image} alt={`Post image ${index + 1}`} className="post-image" />
            ))}
          </div>
        )}

        {post.tags && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
          </div>
        )}
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <span className="action-icon">{isLiked ? '❤️' : '🤍'}</span>
          <span className="action-count">{likes}</span>
        </button>
        
        <button className="action-btn comment-btn">
          <span className="action-icon">💬</span>
          <span className="action-count">{post.comments}</span>
        </button>
        
        <button className="action-btn share-btn" onClick={handleShare}>
          <span className="action-icon">📤</span>
          <span className="action-text">Share</span>
        </button>

        {(post.type === 'alert' || post.type === 'update') && (
          <button className="action-btn subscribe-btn">
            <span className="action-icon">🔔</span>
            <span className="action-text">Subscribe to Updates</span>
          </button>
        )}
      </div>
    </div>
  );
};

// Quick Stats Component
const QuickStats = () => {
  const stats = [
    { label: 'Active Alerts', value: '12', change: '+3', trend: 'up', icon: '🚨' },
    { label: 'Safe Zones', value: '89%', change: '+2%', trend: 'up', icon: '🛡️' },
    { label: 'Community Reports', value: '247', change: '+18', trend: 'up', icon: '👥' },
    { label: 'Response Time', value: '4.2 min', change: '-0.8', trend: 'down', icon: '⏱️' }
  ];

  return (
    <div className="quick-stats">
      <h3 className="stats-title">📊 Quick Stats</h3>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className={`stat-change ${stat.trend}`}>
                {stat.trend === 'up' ? '↗' : '↘'} {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Weather Widget Component
const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState({
    location: 'Mumbai, Maharashtra',
    current: {
      temp: '28°C',
      condition: 'Partly Cloudy',
      windSpeed: '15 km/h',
      waveHeight: '2.1m',
      visibility: '8 km'
    },
    alerts: [
      'High tide at 3:45 PM',
      'Moderate wind conditions'
    ]
  });

  return (
    <div className="weather-widget">
      <h3 className="widget-title">🌊 Ocean Conditions</h3>
      <div className="weather-current">
        <div className="location">{weatherData.location}</div>
        <div className="temperature">{weatherData.current.temp}</div>
        <div className="condition">{weatherData.current.condition}</div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{weatherData.current.windSpeed}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌊</span>
          <span className="detail-label">Wave Height</span>
          <span className="detail-value">{weatherData.current.waveHeight}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">👁️</span>
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{weatherData.current.visibility}</span>
        </div>
      </div>

      <div className="weather-alerts">
        <h4>Marine Alerts</h4>
        {weatherData.alerts.map((alert, index) => (
          <div key={index} className="weather-alert">
            <span className="alert-dot"></span>
            <span>{alert}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Community Bulletin Component
const CommunityBulletin = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [posts, setPosts] = useState([
    {
      id: 1,
      type: 'alert',
      typeName: 'Safety Alert',
      typeIcon: '🚨',
      title: 'High Wave Warning - Chennai Coast',
      location: 'Chennai, Tamil Nadu',
      source: 'INCOIS Official',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '15 minutes ago',
      priority: 'high',
      preview: 'Wave heights of 3-4 meters expected along Chennai coast. Fishermen and beach-goers advised to exercise extreme caution.',
      fullContent: 'Wave heights of 3-4 meters expected along Chennai coast. Fishermen and beach-goers advised to exercise extreme caution. The warning is in effect from 2:00 PM today until 6:00 AM tomorrow. Strong onshore winds of 40-50 kmph are contributing to the rough sea conditions. All fishing operations should be suspended, and people are advised to stay away from the beach areas.',
      images: ['/api/placeholder/300/200'],
      tags: ['HighWaves', 'Chennai', 'SafetyAlert'],
      likes: 342,
      comments: 28,
      shares: 156
    },
    {
      id: 2,
      type: 'update',
      typeName: 'Weather Update',
      typeIcon: '🌊',
      title: 'Cyclonic Storm Formation - Bay of Bengal',
      location: 'Bay of Bengal',
      source: 'IMD Weather',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '1 hour ago',
      priority: 'normal',
      preview: 'A low-pressure area over the Bay of Bengal is likely to intensify into a cyclonic storm within the next 48 hours.',
      fullContent: 'A low-pressure area over the Bay of Bengal is likely to intensify into a cyclonic storm within the next 48 hours. The system is currently located about 800 km southeast of Chennai and is moving in a west-northwestward direction. Coastal areas of Tamil Nadu, Andhra Pradesh, and Odisha are advised to monitor the situation closely. The storm is expected to bring heavy rainfall and strong winds to the eastern coast.',
      images: [],
      tags: ['Cyclone', 'BayOfBengal', 'WeatherUpdate'],
      likes: 198,
      comments: 45,
      shares: 89
    },
    {
      id: 3,
      type: 'community',
      typeName: 'Community News',
      typeIcon: '👥',
      title: 'Successful Beach Cleanup Drive in Goa',
      location: 'Anjuna Beach, Goa',
      source: 'Goa Volunteers',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '3 hours ago',
      priority: 'normal',
      preview: 'Over 200 volunteers participated in the weekend beach cleanup drive, collecting 2 tons of marine debris.',
      fullContent: 'Over 200 volunteers participated in the weekend beach cleanup drive, collecting 2 tons of marine debris. The initiative was organized by local environmental groups and supported by the ResQ-Mate community. Volunteers worked for 4 hours, focusing on plastic waste, fishing nets, and other harmful materials. The collected waste has been sorted for recycling and proper disposal. Similar drives are planned for other coastal areas next month.',
      images: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      tags: ['BeachCleanup', 'Goa', 'Environment'],
      likes: 445,
      comments: 67,
      shares: 234
    },
    {
      id: 4,
      type: 'tip',
      typeName: 'Safety Tip',
      typeIcon: '💡',
      title: 'How to Identify Rip Currents',
      location: 'General Safety',
      source: 'Coast Guard Safety',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '6 hours ago',
      priority: 'normal',
      preview: 'Learn to spot the warning signs of dangerous rip currents that can pull swimmers away from shore.',
      fullContent: 'Learn to spot the warning signs of dangerous rip currents that can pull swimmers away from shore. Look for: 1) Channels of churning, choppy water 2) Lines of foam or debris moving seaward 3) Areas where waves are not breaking 4) Discolored water moving away from shore. If caught in a rip current: Don\'t panic, don\'t try to swim directly back to shore. Instead, swim parallel to the shoreline until you escape the current, then swim at an angle back to shore.',
      images: ['/api/placeholder/300/200'],
      tags: ['RipCurrents', 'SwimmingSafety', 'SafetyTips'],
      likes: 267,
      comments: 34,
      shares: 123
    }
  ]);

  const filteredPosts = posts.filter(post => {
    const matchesFilter = activeFilter === 'all' || 
      (activeFilter === 'alerts' && post.type === 'alert') ||
      (activeFilter === 'updates' && post.type === 'update') ||
      (activeFilter === 'community' && post.type === 'community') ||
      (activeFilter === 'tips' && post.type === 'tip');
    
    const matchesSearch = searchTerm === '' || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.preview.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="community-bulletin-page">
      <Header />
      
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">
            <span className="title-icon">📢</span>
            Community Bulletin
          </h1>
          <p className="page-subtitle">
            Stay informed with real-time alerts, weather updates, community news, and safety information 
            from the ResQ-Mate network and official sources.
          </p>
        </div>

        <LiveAlertBanner />

        <div className="bulletin-layout">
          <div className="bulletin-main">
            <BulletinFilters 
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <div className="bulletin-feed">
              {filteredPosts.length > 0 ? (
                filteredPosts.map(post => (
                  <BulletinPost key={post.id} post={post} />
                ))
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">🔍</div>
                  <h3>No bulletins found</h3>
                  <p>Try adjusting your filters or search terms</p>
                </div>
              )}
            </div>

            <div className="load-more-section">
              <button className="load-more-btn">
                Load More Posts
              </button>
            </div>
          </div>

          <div className="bulletin-sidebar">
            <QuickStats />
            <WeatherWidget />
            
            <div className="quick-actions">
              <h3 className="widget-title">⚡ Quick Actions</h3>
              <div className="action-buttons">
                <button 
                  className="quick-action-btn emergency"
                  onClick={() => navigate('/help')}
                >
                  <span className="btn-icon">🆘</span>
                  Get Help
                </button>
                <button 
                  className="quick-action-btn report"
                  onClick={() => navigate('/report-hazard')}
                >
                  <span className="btn-icon">⚠️</span>
                  Report Hazard
                </button>
                <button 
                  className="quick-action-btn map"
                  onClick={() => navigate('/map')}
                >
                  <span className="btn-icon">🗺️</span>
                  View Map
                </button>
              </div>
            </div>

            <div className="subscribe-widget">
              <h3 className="widget-title">🔔 Stay Updated</h3>
              <p>Get instant notifications for alerts in your area</p>
              <div className="subscribe-form">
                <input 
                  type="tel" 
                  placeholder="Enter your mobile number"
                  className="subscribe-input"
                />
                <button className="subscribe-btn">Subscribe</button>
              </div>
              <div className="subscribe-note">
                📱 SMS alerts • 📧 Email updates • 🔔 Push notifications
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CommunityBulletin;
