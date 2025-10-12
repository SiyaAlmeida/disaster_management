import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './InteractiveMap.css';


// Map Controls Component
const MapControls = ({ filters, setFilters, viewMode, setViewMode }) => {
  const hazardTypes = [
    { id: 'high-waves', name: 'High Waves', icon: '🌊', color: '#007bff' },
    { id: 'strong-currents', name: 'Strong Currents', icon: '💨', color: '#6f42c1' },
    { id: 'coastal-erosion', name: 'Coastal Erosion', icon: '🏔️', color: '#fd7e14' },
    { id: 'debris', name: 'Marine Debris', icon: '🗑️', color: '#6c757d' },
    { id: 'oil-spill', name: 'Oil Spill', icon: '⛽', color: '#343a40' },
    { id: 'storm-surge', name: 'Storm Surge', icon: '⛈️', color: '#20c997' }
  ];

  const severityLevels = [
    { id: 'low', name: 'Low', color: '#28a745' },
    { id: 'moderate', name: 'Moderate', color: '#ffc107' },
    { id: 'high', name: 'High', color: '#fd7e14' },
    { id: 'critical', name: 'Critical', color: '#dc3545' }
  ];

  const toggleFilter = (type, id) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(id) 
        ? prev[type].filter(item => item !== id)
        : [...prev[type], id]
    }));
  };

  return (
    <div className="map-controls">
      <div className="controls-header">
        <h3>Map Controls</h3>
        <div className="view-toggle">
          <button 
            className={`view-btn ${viewMode === 'all' ? 'active' : ''}`}
            onClick={() => setViewMode('all')}
          >
            All Reports
          </button>
          <button 
            className={`view-btn ${viewMode === 'verified' ? 'active' : ''}`}
            onClick={() => setViewMode('verified')}
          >
            Verified Only
          </button>
        </div>
      </div>

      <div className="filter-section">
        <h4>Hazard Types</h4>
        <div className="filter-grid">
          {hazardTypes.map(hazard => (
            <button
              key={hazard.id}
              className={`filter-btn ${filters.hazardTypes.includes(hazard.id) ? 'active' : ''}`}
              onClick={() => toggleFilter('hazardTypes', hazard.id)}
              style={{ '--filter-color': hazard.color }}
            >
              <span className="filter-icon">{hazard.icon}</span>
              <span className="filter-name">{hazard.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Severity Levels</h4>
        <div className="severity-filters">
          {severityLevels.map(level => (
            <button
              key={level.id}
              className={`severity-filter ${filters.severityLevels.includes(level.id) ? 'active' : ''}`}
              onClick={() => toggleFilter('severityLevels', level.id)}
              style={{ 
                '--severity-color': level.color,
                backgroundColor: filters.severityLevels.includes(level.id) ? level.color : 'transparent',
                borderColor: level.color,
                color: filters.severityLevels.includes(level.id) ? 'white' : level.color
              }}
            >
              {level.name}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Data Source</h4>
        <div className="source-filters">
          <label className="source-filter">
            <input
              type="checkbox"
              checked={filters.sources.includes('crowdsourced')}
              onChange={() => toggleFilter('sources', 'crowdsourced')}
            />
            <span>Crowdsourced Reports</span>
          </label>
          <label className="source-filter">
            <input
              type="checkbox"
              checked={filters.sources.includes('social-media')}
              onChange={() => toggleFilter('sources', 'social-media')}
            />
            <span>Social Media</span>
          </label>
          <label className="source-filter">
            <input
              type="checkbox"
              checked={filters.sources.includes('official')}
              onChange={() => toggleFilter('sources', 'official')}
            />
            <span>Official Reports</span>
          </label>
        </div>
      </div>
    </div>
  );
};

// Hazard Marker Component
const HazardMarker = ({ hazard, onClick, isSelected }) => {
  const getHazardIcon = (type) => {
    const icons = {
      'high-waves': '🌊',
      'strong-currents': '💨',
      'coastal-erosion': '🏔️',
      'debris': '🗑️',
      'oil-spill': '⛽',
      'storm-surge': '⛈️'
    };
    return icons[type] || '❗';
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: '#28a745',
      moderate: '#ffc107',
      high: '#fd7e14',
      critical: '#dc3545'
    };
    return colors[severity] || '#6c757d';
  };

  const getVerificationBadge = (status) => {
    const badges = {
      verified: { icon: '✓', color: '#28a745' },
      'under-review': { icon: '⏳', color: '#ffc107' },
      unverified: { icon: '?', color: '#6c757d' }
    };
    return badges[status] || badges.unverified;
  };

  const verification = getVerificationBadge(hazard.verificationStatus);

  return (
    <div 
      className={`hazard-marker ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(hazard)}
      style={{
        left: `${hazard.coordinates.x}%`,
        top: `${hazard.coordinates.y}%`,
        '--severity-color': getSeverityColor(hazard.severity)
      }}
    >
      <div className="marker-icon">
        {getHazardIcon(hazard.type)}
      </div>
      <div 
        className="verification-badge"
        style={{ backgroundColor: verification.color }}
      >
        {verification.icon}
      </div>
      {hazard.isNew && <div className="new-badge">NEW</div>}
    </div>
  );
};

// Hazard Details Panel
const HazardDetailsPanel = ({ hazard, onClose }) => {
  if (!hazard) return null;

  const getSourceIcon = (source) => {
    const icons = {
      crowdsourced: '👥',
      'social-media': '📱',
      official: '🏛️'
    };
    return icons[source] || '📍';
  };

  return (
    <div className="hazard-details-panel">
      <div className="panel-header">
        <h3>
          <span className="hazard-type-icon">
            {hazard.type === 'high-waves' ? '🌊' : 
             hazard.type === 'strong-currents' ? '💨' :
             hazard.type === 'coastal-erosion' ? '🏔️' :
             hazard.type === 'debris' ? '🗑️' :
             hazard.type === 'oil-spill' ? '⛽' : '⛈️'}
          </span>
          {hazard.title}
        </h3>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="panel-content">
        <div className="detail-item">
          <span className="detail-label">📍 Location:</span>
          <span className="detail-value">{hazard.location}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">⚡ Severity:</span>
          <span className={`severity-badge ${hazard.severity}`}>
            {hazard.severity.toUpperCase()}
          </span>
        </div>

        <div className="detail-item">
          <span className="detail-label">✓ Status:</span>
          <span className={`status-badge ${hazard.verificationStatus}`}>
            {hazard.verificationStatus.replace('-', ' ').toUpperCase()}
          </span>
        </div>

        <div className="detail-item">
          <span className="detail-label">{getSourceIcon(hazard.source)} Source:</span>
          <span className="detail-value">{hazard.source.replace('-', ' ')}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">⏰ Reported:</span>
          <span className="detail-value">{hazard.reportedAt}</span>
        </div>

        <div className="detail-item description">
          <span className="detail-label">📝 Description:</span>
          <p className="detail-value">{hazard.description}</p>
        </div>

        {hazard.images && hazard.images.length > 0 && (
          <div className="detail-item">
            <span className="detail-label">📷 Images:</span>
            <div className="image-gallery">
              {hazard.images.map((image, index) => (
                <img key={index} src={image} alt={`Hazard ${index + 1}`} className="hazard-image" />
              ))}
            </div>
          </div>
        )}

        <div className="panel-actions">
          <button className="action-btn primary">Share Report</button>
          <button className="action-btn secondary">Flag as Resolved</button>
        </div>
      </div>
    </div>
  );
};

// Real-time Updates Component
const RealTimeStatus = ({ lastUpdate, totalReports, newReports }) => {
  const [isLive, setIsLive] = useState(true);

  return (
    <div className="realtime-status">
      <div className="status-indicator">
        <div className={`live-dot ${isLive ? 'active' : ''}`}></div>
        <span>Live Updates</span>
      </div>
      <div className="status-stats">
        <span className="stat-item">
          <strong>{totalReports}</strong> Total Reports
        </span>
        <span className="stat-item">
          <strong>{newReports}</strong> New Today
        </span>
        <span className="stat-item">
          Last Update: <strong>{lastUpdate}</strong>
        </span>
      </div>
    </div>
  );
};

// Main Interactive Map Component
const InteractiveMap = () => {
  const navigate = useNavigate();
  const [selectedHazard, setSelectedHazard] = useState(null);
  const [viewMode, setViewMode] = useState('all');
  const [filters, setFilters] = useState({
    hazardTypes: ['high-waves', 'strong-currents', 'coastal-erosion', 'debris', 'oil-spill', 'storm-surge'],
    severityLevels: ['low', 'moderate', 'high', 'critical'],
    sources: ['crowdsourced', 'social-media', 'official']
  });

  // Mock hazard data
  const [hazards, setHazards] = useState([
    {
      id: 1,
      type: 'high-waves',
      title: 'Dangerous Wave Conditions',
      location: 'Marina Beach, Chennai',
      coordinates: { x: 15, y: 25 },
      severity: 'high',
      verificationStatus: 'verified',
      source: 'crowdsourced',
      reportedAt: '2 hours ago',
      isNew: true,
      description: 'Unusually high waves observed at Marina Beach. Wave height approximately 8-10 feet. Strong undertow present. Beach authorities have issued warnings.',
      images: []
    },
    {
      id: 2,
      type: 'coastal-erosion',
      title: 'Severe Coastal Erosion',
      location: 'Kovalam Beach, Kerala',
      coordinates: { x: 30, y: 70 },
      severity: 'critical',
      verificationStatus: 'verified',
      source: 'official',
      reportedAt: '5 hours ago',
      isNew: false,
      description: 'Significant erosion detected along 500m stretch of coastline. Immediate evacuation of nearby structures recommended.',
      images: []
    },
    {
      id: 3,
      type: 'strong-currents',
      title: 'Dangerous Rip Currents',
      location: 'Goa Beaches',
      coordinates: { x: 60, y: 45 },
      severity: 'moderate',
      verificationStatus: 'under-review',
      source: 'social-media',
      reportedAt: '1 hour ago',
      isNew: true,
      description: 'Multiple social media reports of strong rip currents affecting swimmers. Lifeguards on high alert.',
      images: []
    },
    {
      id: 4,
      type: 'oil-spill',
      title: 'Minor Oil Contamination',
      location: 'Mumbai Harbor',
      coordinates: { x: 75, y: 30 },
      severity: 'low',
      verificationStatus: 'unverified',
      source: 'crowdsourced',
      reportedAt: '30 minutes ago',
      isNew: true,
      description: 'Small oil slick reported in harbor area. Source unknown. Coast Guard investigating.',
      images: []
    },
    {
      id: 5,
      type: 'debris',
      title: 'Marine Debris Accumulation',
      location: 'Visakhapatnam Coast',
      coordinates: { x: 45, y: 60 },
      severity: 'moderate',
      verificationStatus: 'verified',
      source: 'official',
      reportedAt: '3 hours ago',
      isNew: false,
      description: 'Large accumulation of marine debris washing ashore. Cleanup operations initiated.',
      images: []
    }
  ]);

  // Filter hazards based on current filters and view mode
  const filteredHazards = hazards.filter(hazard => {
    const typeMatch = filters.hazardTypes.includes(hazard.type);
    const severityMatch = filters.severityLevels.includes(hazard.severity);
    const sourceMatch = filters.sources.includes(hazard.source);
    const viewMatch = viewMode === 'all' || hazard.verificationStatus === 'verified';
    
    return typeMatch && severityMatch && sourceMatch && viewMatch;
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new hazard reports
      const shouldAddNew = Math.random() < 0.1; // 10% chance every 5 seconds
      if (shouldAddNew) {
        const newHazard = {
          id: Date.now(),
          type: ['high-waves', 'strong-currents', 'debris'][Math.floor(Math.random() * 3)],
          title: 'New Hazard Detected',
          location: 'Various Locations',
          coordinates: { x: Math.random() * 80 + 10, y: Math.random() * 60 + 20 },
          severity: ['low', 'moderate', 'high'][Math.floor(Math.random() * 3)],
          verificationStatus: 'unverified',
          source: 'social-media',
          reportedAt: 'Just now',
          isNew: true,
          description: 'Recently reported hazard detected through social media monitoring.',
          images: []
        };
        
        setHazards(prev => [newHazard, ...prev]);
        
        // Remove new badge after 10 seconds
        setTimeout(() => {
          setHazards(prev => prev.map(h => 
            h.id === newHazard.id ? { ...h, isNew: false } : h
          ));
        }, 10000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleMarkerClick = (hazard) => {
    setSelectedHazard(hazard);
  };

  const handleAddReport = () => {
    navigate('/report-hazard');
  };

  return (
    <div className="interactive-map-page">
      
      
      <main className="map-main">
        <div className="map-header">
          <h1 className="map-title">Real-Time Ocean Hazard Map</h1>
          <p className="map-subtitle">
            Live visualization of crowdsourced reports and verified ocean hazards
          </p>
          <button className="add-report-btn" onClick={handleAddReport}>
            <span className="btn-icon">📍</span>
            Report New Hazard
          </button>
        </div>

        <RealTimeStatus 
          lastUpdate="2 minutes ago"
          totalReports={hazards.length}
          newReports={hazards.filter(h => h.isNew).length}
        />

        <div className="map-container">
          <div className="map-sidebar">
            <MapControls 
              filters={filters}
              setFilters={setFilters}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
          </div>

          <div className="map-area">
            <div className="map-canvas">
              {/* Simulated map background */}
              <div className="map-background">
                <div className="coastline"></div>
                <div className="ocean-area"></div>
              </div>
              
              {/* Hazard markers */}
              {filteredHazards.map(hazard => (
                <HazardMarker
                  key={hazard.id}
                  hazard={hazard}
                  onClick={handleMarkerClick}
                  isSelected={selectedHazard?.id === hazard.id}
                />
              ))}
            </div>

            {/* Map legend */}
            <div className="map-legend">
              <h4>Legend</h4>
              <div className="legend-items">
                <div className="legend-item">
                  <span className="legend-marker verified">✓</span>
                  <span>Verified</span>
                </div>
                <div className="legend-item">
                  <span className="legend-marker under-review">⏳</span>
                  <span>Under Review</span>
                </div>
                <div className="legend-item">
                  <span className="legend-marker unverified">?</span>
                  <span>Unverified</span>
                </div>
              </div>
            </div>
          </div>

          {selectedHazard && (
            <HazardDetailsPanel
              hazard={selectedHazard}
              onClose={() => setSelectedHazard(null)}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default InteractiveMap;
