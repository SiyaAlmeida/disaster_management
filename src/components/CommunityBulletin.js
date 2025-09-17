import React, { useState, useEffect } from 'react';
import { getReports, subscribeReports } from '../reportStore';
import { useNavigate } from 'react-router-dom';
import './CommunityBulletin.css';


// Live Alert Banner Component (dismissible)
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

  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div className="live-alert-banner">
      <div className="alert-header">
        <h3>Live Alerts</h3>
        <div className="live-indicator">
          <div className="pulse-dot"></div>
          <span>LIVE</span>
        </div>
        <button className="banner-dismiss" aria-label="Dismiss live alerts" onClick={() => setHidden(true)}>✖</button>
      </div>
      <div className="alerts-carousel">
        {alerts.map(alert => (
          <div 
            key={alert.id} 
            className={`alert-item ${alert.type}`}
            style={{ '--alert-color': getAlertColor(alert.type) }}
          >
            <div className="alert-icon" aria-hidden="true"></div>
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
            <span className="filter-icon" aria-hidden="true"></span>
            <span className="filter-name">{filter.name}</span>
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Bulletin Post Component
const BulletinPost = ({ post, threadCount = 0, onViewThread }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);

  const isVerifiedSource = /INCOIS|IMD|Official|Authority|Coast Guard|Tsunami Centre/i.test(post.source || '');
  const credibility = isVerifiedSource ? 'official' : /Moderator|ResQ/i.test(post.source || '') ? 'trusted' : 'community';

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
              <span className="source-name">
                {post.source}
                {isVerifiedSource && <span className="verified-tick" title="Verified source">✔</span>}
              </span>
              <span className="post-time">{post.timestamp}</span>
            </div>
          </div>
          <span className={`credibility-badge ${credibility}`} title="Source credibility">
            {credibility === 'official' ? 'Official' : credibility === 'trusted' ? 'Trusted' : 'Community'}
          </span>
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

        {post.tags && post.tags.length > 0 && threadCount > 1 && (
          <div className="thread-cta">
            <button className="view-thread-btn" onClick={() => onViewThread && onViewThread(post.tags[0])}>
              View thread ({threadCount})
            </button>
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
  const [subscriptions, setSubscriptions] = useState([]);
  const [districtChoice, setDistrictChoice] = useState('');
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
    },
    {
      id: 5,
      type: 'alert',
      typeName: 'Tsunami Advisory',
      typeIcon: '🌊',
      title: 'Tsunami Advisory - Andaman & Nicobar Islands',
      location: 'Port Blair, A&N',
      source: 'INCOIS Tsunami Centre',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: 'Just now',
      priority: 'high',
      preview: 'Undersea seismic activity detected near Sumatra. No immediate threat, but advisory in effect for A&N coastline. Evacuation routes on standby.',
      fullContent: 'An M6.5 undersea event has been recorded near the Sumatra trench. Model runs indicate no immediate impact to Indian mainland. Advisory issued for Andaman & Nicobar Islands: stay away from shore, secure boats, and follow local authority instructions. Next update in 30 minutes or upon significant change.',
      images: [],
      tags: ['TsunamiAdvisory', 'Andaman', 'INCOIS'],
      likes: 120,
      comments: 19,
      shares: 75
    },
    {
      id: 6,
      type: 'update',
      typeName: 'Storm Surge Update',
      typeIcon: '🌪️',
      title: 'Storm Surge Forecast - Kerala Coast',
      location: 'Kollam to Kochi, Kerala',
      source: 'IMD Storm Surge Unit',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '30 minutes ago',
      priority: 'high',
      preview: '1.0–1.5 m positive surge expected during tonight’s high tide windows. Harbor authorities alert issued.',
      fullContent: 'Numerical guidance indicates a 1.0–1.5 m storm surge along Kollam–Kochi stretch aligned with the 23:30–01:00 high tide. Harbor entries restricted; small crafts advised to move to inner channels. Beach access closed by district authorities until further notice.',
      images: ['/api/placeholder/300/200'],
      tags: ['StormSurge', 'Kerala', 'HighTide'],
      likes: 211,
      comments: 32,
      shares: 110
    },
    {
      id: 7,
      type: 'alert',
      typeName: 'Rip Current Alert',
      typeIcon: '⚠️',
      title: 'Rip Current Risk - Mumbai Beaches',
      location: 'Juhu, Versova, Mumbai',
      source: 'Mumbai Lifeguard Service',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '45 minutes ago',
      priority: 'high',
      preview: 'Lifeguards report strong rip channels after noon. Red flag hoisted. Swimming prohibited.',
      fullContent: 'Persistent long-period swells are creating strong rip channels near the northern groynes. Red flags are up. Do not enter the water. Parents are requested to keep children away from the surf zone. Follow lifeguard instructions at all times.',
      images: ['/api/placeholder/300/200'],
      tags: ['RipCurrent', 'Mumbai', 'BeachSafety'],
      likes: 356,
      comments: 61,
      shares: 190
    },
    {
      id: 8,
      type: 'update',
      typeName: 'Coastal Current Advisory',
      typeIcon: '🧭',
      title: 'Strong Southward Coastal Currents - Odisha',
      location: 'Puri, Odisha',
      source: 'INCOIS Ocean State Forecast',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '2 hours ago',
      priority: 'normal',
      preview: 'Surface currents 0.8–1.0 m/s trending southward. Drifting and net entanglement risks elevated for small craft.',
      fullContent: 'HF radar and model fields indicate persistent southward currents up to 1.0 m/s along the Odisha nearshore. Fisherfolk are advised to check moorings, avoid setting long drift nets, and use AIS reflectors if available. Conditions expected to ease after 24–36 hours.',
      images: [],
      tags: ['CoastalCurrent', 'Odisha', 'FishermenAdvisory'],
      likes: 102,
      comments: 14,
      shares: 57
    },
    {
      id: 9,
      type: 'community',
      typeName: 'Crowd Report',
      typeIcon: '📱',
      title: 'User Reports Flooded Jetty - Veraval',
      location: 'Veraval, Gujarat',
      source: 'Crowdsourced via Samudra‑Setu',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '3 hours ago',
      priority: 'normal',
      preview: 'Multiple users shared images of overtopping waves at the fish landing jetty during spring tide.',
      fullContent: 'Five independent submissions show overtopping at the Veraval jetty. Content verified by local moderator. Harbor master notified and barriers placed to restrict access. Please avoid the area until the next low tide recedes.',
      images: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      tags: ['Overtopping', 'Jetty', 'Gujarat'],
      likes: 175,
      comments: 23,
      shares: 84
    },
    {
      id: 10,
      type: 'tip',
      typeName: 'Preparedness Tip',
      typeIcon: '🧳',
      title: 'Cyclone Readiness Checklist for Coastal Families',
      location: 'All Coastal Districts',
      source: 'Disaster Management Authority',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: 'Yesterday',
      priority: 'normal',
      preview: 'Pack documents, medicines, water, radio, and a flashlight. Keep fuel tanks topped and phones charged.',
      fullContent: 'Prepare a go-bag with IDs, emergency contacts, basic medicines, water, dry rations for 48 hours, torch with batteries, power bank, and a small first-aid kit. Identify nearest shelter and evacuation routes. For fishermen, secure nets and haul boats above HAT level where possible.',
      images: [],
      tags: ['Preparedness', 'Cyclone', 'FamilySafety'],
      likes: 420,
      comments: 52,
      shares: 260
    },
    {
      id: 11,
      type: 'update',
      typeName: 'Misinformation Check',
      typeIcon: '🔎',
      title: 'Viral “Tsunami Imminent in Chennai” Post Debunked',
      location: 'Social Media',
      source: 'ResQ‑Mate Fact‑Check',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: '4 hours ago',
      priority: 'normal',
      preview: 'No tsunami alert issued for Chennai. The circulated video is from 2018 Indonesia event.',
      fullContent: 'Our moderator team matched the viral clip to a 2018 Indonesia video using visual similarity search. INCOIS confirms no tsunami alert for Chennai at present. Please rely on official bulletins and this app for updates.',
      images: [],
      tags: ['RumorControl', 'FactCheck', 'Tsunami'],
      likes: 298,
      comments: 40,
      shares: 140
    }
  ]);

  // Ingest client-side reports as community posts
  useEffect(() => {
    const mapReportToPost = (r) => ({
      id: r.id,
      type: 'community',
      typeName: 'New Report',
      typeIcon: '📱',
      title: r.description?.slice(0, 80) || 'New hazard report',
      location: r.location || 'Unspecified',
      source: r.source || 'Samudra-Setu',
      authorAvatar: '/api/placeholder/40/40',
      timestamp: new Date(r.timestamp).toLocaleString(),
      priority: r.severity === 'critical' ? 'high' : 'normal',
      preview: r.description,
      fullContent: r.description,
      images: r.media ? [r.media] : [],
      tags: [r.type || 'report'],
      likes: 0,
      comments: 0,
      shares: 0
    });

    const seed = getReports().map(mapReportToPost);
    if (seed.length) setPosts((prev) => [...seed, ...prev]);
    const unsub = subscribeReports(() => {
      const next = getReports().map(mapReportToPost);
      setPosts((prev) => {
        const existingIds = new Set(prev.map(p => p.id));
        const merged = [...next.filter(p => !existingIds.has(p.id)), ...prev];
        return merged;
      });
    });
    return () => unsub();
  }, []);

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

  // Simple event-thread grouping by first tag
  const groupByFirstTag = (items) => {
    const map = new Map();
    items.forEach(p => {
      const key = p.tags && p.tags.length ? p.tags[0] : `post-${p.id}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(p);
    });
    return Array.from(map.entries());
  };

  const grouped = groupByFirstTag(filteredPosts);

  const handleViewThread = (tag) => {
    setActiveFilter('all');
    setSearchTerm(tag);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allDistricts = ['Chennai','Puducherry','Goa','Kollam','Kochi','Mumbai','Puri','Veraval','Port Blair'];
  const toggleSubscribe = () => {
    if (!districtChoice) return alert('Select a district first');
    if (subscriptions.includes(districtChoice)) {
      setSubscriptions(subscriptions.filter(d => d !== districtChoice));
    } else {
      setSubscriptions([...subscriptions, districtChoice]);
    }
  };

  return (
    <div className="community-bulletin-page">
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
              {grouped.length > 0 ? (
                grouped.map(([tag, items]) => (
                  <div key={tag} className="thread-group">
                    {tag && !String(tag).startsWith('post-') && (
                      <div className="thread-header">#{tag} · {items.length} posts</div>
                    )}
                    {items.map(p => (
                      <BulletinPost key={p.id} post={p} threadCount={items.length} onViewThread={handleViewThread} />
                    ))}
                  </div>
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
              <h3 className="widget-title">🔔 Push Notifications</h3>
              <p>Select your coastal district to receive alerts on this device.</p>
              <div className="subscribe-form">
                <select className="subscribe-input" value={districtChoice} onChange={(e)=>setDistrictChoice(e.target.value)}>
                  <option value="">Select district</option>
                  {allDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <button className="subscribe-btn" onClick={toggleSubscribe}>
                  {subscriptions.includes(districtChoice) ? 'Unsubscribe' : 'Subscribe'}
                </button>
              </div>
              {subscriptions.length > 0 && (
                <div className="subscribe-note">Subscribed: {subscriptions.join(', ')}</div>
              )}
            </div>
            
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
                  onClick={() => navigate('/reporting')}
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
