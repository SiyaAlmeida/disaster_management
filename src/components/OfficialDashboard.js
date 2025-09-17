import React, { useState, useEffect, useRef } from 'react';
import { getReports, subscribeReports } from '../reportStore';
import { useNavigate } from 'react-router-dom';
import './OfficialDashboard.css';

// Secure Header Component
const SecureHeader = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <header className="secure-header">
      <div className="header-container">
        <div className="logo-section">
          <div className="official-logo">
            <div className="logo-icon">
              <div className="flame-icon" aria-hidden="true"></div>
            </div>
            <div className="logo-text">
              <span className="brand-name">Samudra-Setu</span>
              <span className="official-badge">Official Dashboard</span>
            </div>
          </div>
        </div>

        <div className="header-info">
          <div className="system-status">
            <div className="status-indicator active"></div>
            <span>System Operational</span>
          </div>
          <div className="last-sync">
            Last Sync: <strong>2 min ago</strong>
          </div>
        </div>

        <div className="user-section">
          <div className="user-info">
            <span className="user-role">{user.role}</span>
            <span className="user-name">{user.name}</span>
            <span className="user-agency">{user.agency}</span>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <span className="logout-icon" aria-hidden="true"></span>
            Secure Logout
          </button>
        </div>
      </div>
    </header>
  );
};

// Navigation Sidebar Component
const NavigationSidebar = ({ activeSection, setActiveSection }) => {
  const sections = [
    { id: 'overview', name: 'Overview', icon: '📊', badge: null },
    { id: 'alerts', name: 'Alert Management', icon: '🚨', badge: '12' },
    { id: 'monitoring', name: 'Real-time Monitoring', icon: '📡', badge: 'LIVE' },
    { id: 'analytics', name: 'Trend Analysis', icon: '📈', badge: null },
    { id: 'advisories', name: 'Issue Advisories', icon: '📋', badge: '3' },
    { id: 'reports', name: 'Reports & Data', icon: '📄', badge: null },
    { id: 'coordination', name: 'Multi-Agency', icon: '🏛️', badge: null },
    { id: 'settings', name: 'System Settings', icon: '⚙️', badge: null }
  ];

  return (
    <nav className="navigation-sidebar">
      <div className="nav-header">
        <h3>Authority Dashboard</h3>
      </div>
      <ul className="nav-menu">
        {sections.map(section => (
          <li key={section.id} className="nav-item">
            <button
              className={`nav-button ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="nav-icon">{section.icon}</span>
              <span className="nav-text">{section.name}</span>
              {section.badge && (
                <span className={`nav-badge ${section.badge === 'LIVE' ? 'live' : ''}`}>
                  {section.badge}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// Overview Dashboard Component
const OverviewDashboard = () => {
  const kpiData = [
    { label: 'Active Alerts', value: '12', change: '+3', trend: 'up', color: '#dc3545' },
    { label: 'Reports Today', value: '847', change: '+156', trend: 'up', color: '#007bff' },
    { label: 'Verified Incidents', value: '23', change: '-2', trend: 'down', color: '#28a745' },
    { label: 'Agencies Connected', value: '47', change: '0', trend: 'neutral', color: '#6f42c1' }
  ];

  const [recentActivity, setRecentActivity] = useState([
    { time: '10:45 AM', type: 'Critical Alert', message: 'High waves detected at Marina Beach, Chennai', severity: 'critical' },
    { time: '10:32 AM', type: 'Report Verified', message: 'Coastal erosion report confirmed by field team', severity: 'info' },
    { time: '10:15 AM', type: 'Advisory Issued', message: 'Storm surge warning for Goa coastline', severity: 'warning' },
    { time: '09:58 AM', type: 'System Update', message: 'Social media monitoring enhanced', severity: 'info' },
    { time: '09:45 AM', type: 'Agency Alert', message: 'IMD coordination established for cyclone tracking', severity: 'success' }
  ]);

  useEffect(() => {
    const toAct = (r) => ({
      time: new Date(r.timestamp).toLocaleTimeString(),
      type: 'New Public Report',
      message: `${r.severity.toUpperCase()} ${r.type} at ${r.location || 'unspecified'} — ${r.description?.slice(0,70)}`,
      severity: r.severity === 'critical' ? 'critical' : 'warning'
    });
    const seed = getReports().map(toAct);
    if (seed.length) setRecentActivity((prev) => [...seed, ...prev]);
    const unsub = subscribeReports((r)=>{
      const next = r ? [toAct(r)] : getReports().map(toAct);
      setRecentActivity((prev)=>[...next, ...prev].slice(0,50));
    });
    return () => unsub();
  }, []);

  return (
    <div className="overview-dashboard">
      <div className="dashboard-header">
        <h2>Command Center Overview</h2>
        <div className="header-actions">
          <button className="action-btn primary">
            <span className="btn-icon">🚨</span>
            Emergency Protocol
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">📊</span>
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiData.map((kpi, index) => (
          <div key={index} className="kpi-card">
            <div className="kpi-header">
              <h3 className="kpi-label">{kpi.label}</h3>
              <div className={`kpi-trend ${kpi.trend}`}>
                <span className="trend-icon">
                  {kpi.trend === 'up' ? '↗' : kpi.trend === 'down' ? '↘' : '→'}
                </span>
                <span className="trend-value">{kpi.change}</span>
              </div>
            </div>
            <div className="kpi-value" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Map Section */}
        <div className="dashboard-section map-section">
          <h3 className="section-title">
            <span className="title-icon">🗺️</span>
            Real-time Situation Map
          </h3>
          <div className="map-container">
            <div className="situation-map">
              <div className="map-overlay">
                <div className="active-marker critical" style={{ top: '25%', left: '20%' }}>
                  <span>🌊</span>
                  <div className="marker-popup">High Waves - Chennai</div>
                </div>
                <div className="active-marker warning" style={{ top: '45%', left: '60%' }}>
                  <span>⛈️</span>
                  <div className="marker-popup">Storm Alert - Goa</div>
                </div>
                <div className="active-marker info" style={{ top: '70%', left: '35%' }}>
                  <span>🏔️</span>
                  <div className="marker-popup">Erosion - Kerala</div>
                </div>
              </div>
            </div>
            <div className="map-controls">
              <button className="map-btn">Satellite View</button>
              <button className="map-btn active">Threat Layer</button>
              <button className="map-btn">Weather Overlay</button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-section activity-section">
          <h3 className="section-title">
            <span className="title-icon">📋</span>
            Recent Activity
          </h3>
          <div className="activity-feed">
            {recentActivity.map((activity, index) => (
              <div key={index} className={`activity-item ${activity.severity}`}>
                <div className="activity-time">{activity.time}</div>
                <div className="activity-content">
                  <div className="activity-type">{activity.type}</div>
                  <div className="activity-message">{activity.message}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics Charts */}
      <div className="charts-section">
        <div className="chart-container">
          <h3 className="section-title">
            <span className="title-icon">📈</span>
            Incident Trends (Last 7 Days)
          </h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              <div className="chart-bar" style={{ height: '60%' }}></div>
              <div className="chart-bar" style={{ height: '80%' }}></div>
              <div className="chart-bar" style={{ height: '45%' }}></div>
              <div className="chart-bar" style={{ height: '90%' }}></div>
              <div className="chart-bar" style={{ height: '70%' }}></div>
              <div className="chart-bar" style={{ height: '55%' }}></div>
              <div className="chart-bar" style={{ height: '85%' }}></div>
            </div>
          </div>
        </div>

        <div className="chart-container">
          <h3 className="section-title">
            <span className="title-icon">🎯</span>
            Response Time Analysis
          </h3>
          <div className="response-metrics">
            <div className="metric-item">
              <span className="metric-label">Avg Response Time</span>
              <span className="metric-value">4.2 min</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Target SLA</span>
              <span className="metric-value">5.0 min</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Compliance Rate</span>
              <span className="metric-value success">94.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Alert Management Component
const AlertManagement = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 'ALT-001',
      title: 'Critical Wave Conditions - Marina Beach',
      severity: 'critical',
      status: 'active',
      source: 'INCOIS Buoy Network',
      location: 'Chennai, Tamil Nadu',
      timestamp: '2025-09-16 10:45:32',
      description: 'Wave height exceeding 4.5m detected. Immediate action required.',
      affectedPopulation: '~50,000',
      assignedTo: 'Tamil Nadu Disaster Management',
      actions: ['SMS Alert Sent', 'Media Advisory Issued']
    },
    {
      id: 'ALT-002',
      title: 'Storm Surge Warning - Goa Coastline',
      severity: 'high',
      status: 'pending-verification',
      source: 'Social Media Monitoring',
      location: 'Panaji, Goa',
      timestamp: '2025-09-16 10:32:15',
      description: 'Multiple reports of unusual tidal behavior and rising water levels.',
      affectedPopulation: '~25,000',
      assignedTo: 'Goa State Emergency Response',
      actions: ['Field Team Dispatched']
    },
    {
      id: 'ALT-003',
      title: 'Coastal Erosion Monitoring',
      severity: 'moderate',
      status: 'under-review',
      source: 'Crowdsourced Report',
      location: 'Kovalam, Kerala',
      timestamp: '2025-09-16 09:15:47',
      description: 'Progressive erosion observed over 500m coastline stretch.',
      affectedPopulation: '~15,000',
      assignedTo: 'Kerala Coastal Zone Management',
      actions: ['Assessment Scheduled']
    }
  ]);

  const handleStatusChange = (alertId, newStatus) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: newStatus } : alert
    ));
  };

  const getSeverityBadge = (severity) => {
    const badges = {
      critical: { color: '#dc3545', icon: '🔴' },
      high: { color: '#fd7e14', icon: '🟠' },
      moderate: { color: '#ffc107', icon: '🟡' },
      low: { color: '#28a745', icon: '🟢' }
    };
    return badges[severity] || badges.moderate;
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { color: '#dc3545', text: 'ACTIVE' },
      'pending-verification': { color: '#ffc107', text: 'PENDING VERIFICATION' },
      'under-review': { color: '#6f42c1', text: 'UNDER REVIEW' },
      resolved: { color: '#28a745', text: 'RESOLVED' }
    };
    return badges[status] || badges.active;
  };

  return (
    <div className="alert-management">
      <div className="section-header">
        <h2>Alert Management System</h2>
        <div className="header-filters">
          <select className="filter-select">
            <option>All Severities</option>
            <option>Critical Only</option>
            <option>High & Critical</option>
          </select>
          <select className="filter-select">
            <option>All Statuses</option>
            <option>Active Only</option>
            <option>Pending Review</option>
          </select>
          <button className="action-btn primary">
            <span className="btn-icon">🚨</span>
            Create Emergency Alert
          </button>
        </div>
      </div>

      <div className="alerts-grid">
        {alerts.map(alert => {
          const severityBadge = getSeverityBadge(alert.severity);
          const statusBadge = getStatusBadge(alert.status);
          
          return (
            <div key={alert.id} className={`alert-card ${alert.severity}`}>
              <div className="alert-header">
                <div className="alert-id">{alert.id}</div>
                <div className="alert-badges">
                  <span 
                    className="severity-badge"
                    style={{ backgroundColor: severityBadge.color }}
                  >
                    {severityBadge.icon} {alert.severity.toUpperCase()}
                  </span>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: statusBadge.color }}
                  >
                    {statusBadge.text}
                  </span>
                </div>
              </div>

              <div className="alert-content">
                <h3 className="alert-title">{alert.title}</h3>
                <p className="alert-description">{alert.description}</p>

                <div className="alert-details">
                  <div className="detail-row">
                    <span className="detail-label">📍 Location:</span>
                    <span className="detail-value">{alert.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📊 Source:</span>
                    <span className="detail-value">{alert.source}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">👥 Affected:</span>
                    <span className="detail-value">{alert.affectedPopulation}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">👤 Assigned:</span>
                    <span className="detail-value">{alert.assignedTo}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">⏰ Time:</span>
                    <span className="detail-value">{alert.timestamp}</span>
                  </div>
                </div>

                <div className="actions-taken">
                  <h4>Actions Taken:</h4>
                  <div className="action-list">
                    {alert.actions.map((action, index) => (
                      <span key={index} className="action-item">✓ {action}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="alert-actions">
                <select 
                  value={alert.status}
                  onChange={(e) => handleStatusChange(alert.id, e.target.value)}
                  className="status-select"
                >
                  <option value="active">Active</option>
                  <option value="pending-verification">Pending Verification</option>
                  <option value="under-review">Under Review</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button className="action-btn secondary">View Details</button>
                <button className="action-btn primary">Issue Advisory</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Real-time Monitoring Component
const RealTimeMonitoring = () => {
  const [monitoringData, setMonitoringData] = useState({
    dataStreams: [
      { name: 'Buoy Network', status: 'active', lastUpdate: '30 sec ago', value: '156 stations', health: 98 },
      { name: 'Satellite Imagery', status: 'active', lastUpdate: '2 min ago', value: '12 feeds', health: 100 },
      { name: 'Social Media', status: 'active', lastUpdate: '15 sec ago', value: '2.4k mentions', health: 95 },
      { name: 'Crowdsourced Reports', status: 'active', lastUpdate: '45 sec ago', value: '23 new', health: 89 },
      { name: 'Weather Stations', status: 'warning', lastUpdate: '5 min ago', value: '89 stations', health: 85 },
      { name: 'Coastal Cameras', status: 'active', lastUpdate: '1 min ago', value: '67 feeds', health: 92 }
    ],
    systemHealth: {
      overall: 94,
      processing: 97,
      storage: 91,
      network: 96,
      alerts: 99
    }
  });

  const getHealthColor = (health) => {
    if (health >= 95) return '#28a745';
    if (health >= 85) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="realtime-monitoring">
      <div className="monitoring-header">
        <h2>Real-time Monitoring Console</h2>
        <div className="system-overview">
          <div className="overall-health">
            <div className="health-circle" style={{ '--health-percentage': `${monitoringData.systemHealth.overall}%` }}>
              <span className="health-value">{monitoringData.systemHealth.overall}%</span>
              <span className="health-label">System Health</span>
            </div>
          </div>
        </div>
      </div>

      {/* Data Streams Grid */}
      <div className="data-streams-grid">
        {monitoringData.dataStreams.map((stream, index) => (
          <div key={index} className={`stream-card ${stream.status}`}>
            <div className="stream-header">
              <h3 className="stream-name">{stream.name}</h3>
              <div className={`stream-status ${stream.status}`}>
                <div className="status-dot"></div>
                <span>{stream.status.toUpperCase()}</span>
              </div>
            </div>

            <div className="stream-metrics">
              <div className="metric-item">
                <span className="metric-label">Current Value:</span>
                <span className="metric-value">{stream.value}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Last Update:</span>
                <span className="metric-value">{stream.lastUpdate}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Health:</span>
                <span className="metric-value" style={{ color: getHealthColor(stream.health) }}>
                  {stream.health}%
                </span>
              </div>
            </div>

            <div className="stream-actions">
              <button className="stream-btn">View Details</button>
              <button className="stream-btn">Configure</button>
            </div>
          </div>
        ))}
      </div>

      {/* System Health Dashboard */}
      <div className="system-health-section">
        <h3 className="section-title">
          <span className="title-icon">⚡</span>
          System Performance Metrics
        </h3>
        <div className="health-metrics">
          {Object.entries(monitoringData.systemHealth).map(([key, value]) => (
            <div key={key} className="health-metric">
              <div className="metric-header">
                <span className="metric-name">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span className="metric-percentage" style={{ color: getHealthColor(value) }}>
                  {value}%
                </span>
              </div>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${value}%`,
                    backgroundColor: getHealthColor(value)
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Feed Monitor */}
      <div className="live-feed-section">
        <h3 className="section-title">
          <span className="title-icon">📡</span>
          Live Data Feed
        </h3>
        <div className="live-feed-monitor">
          <div className="feed-item new">
            <span className="feed-time">11:23:45</span>
            <span className="feed-source">[BUOY-CHN-001]</span>
            <span className="feed-message">Wave height: 2.8m, Wind speed: 45 km/h</span>
          </div>
          <div className="feed-item">
            <span className="feed-time">11:23:42</span>
            <span className="feed-source">[SOCIAL-MEDIA]</span>
            <span className="feed-message">High tide warning shared 127 times in Goa region</span>
          </div>
          <div className="feed-item">
            <span className="feed-time">11:23:38</span>
            <span className="feed-source">[SATELLITE]</span>
            <span className="feed-message">Cloud formation detected 200km off Kerala coast</span>
          </div>
          <div className="feed-item warning">
            <span className="feed-time">11:23:35</span>
            <span className="feed-source">[WEATHER-STN]</span>
            <span className="feed-message">Pressure drop detected at Visakhapatnam station</span>
          </div>
          <div className="feed-item">
            <span className="feed-time">11:23:32</span>
            <span className="feed-source">[CROWDSOURCE]</span>
            <span className="feed-message">New erosion report submitted from Puri Beach</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Advisory Issuance Component
const AdvisoryIssuance = () => {
  const [advisoryForm, setAdvisoryForm] = useState({
    title: '',
    severity: 'moderate',
    category: '',
    affectedAreas: [],
    validUntil: '',
    description: '',
    actionItems: [],
    targetAgencies: [],
    languages: ['english'],
    priority: 'normal'
  });

  const categories = [
    'High Wave Alert',
    'Storm Surge Warning',
    'Coastal Erosion Advisory',
    'Marine Debris Alert',
    'Oil Spill Response',
    'Tsunami Warning',
    'General Safety Advisory'
  ];

  const agencies = [
    'Indian Coast Guard',
    'State Disaster Management',
    'Port Authorities',
    'Fishing Community',
    'Tourism Departments',
    'Local Administration',
    'Media Outlets'
  ];

  const handleFormChange = (field, value) => {
    setAdvisoryForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field, item, checked) => {
    setAdvisoryForm(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], item]
        : prev[field].filter(i => i !== item)
    }));
  };

  return (
    <div className="advisory-issuance">
      <div className="section-header">
        <h2>Official Advisory Issuance System</h2>
        <div className="header-info">
          <span className="info-item">
            <strong>Authority:</strong> INCOIS - Government of India
          </span>
          <span className="info-item">
            <strong>Classification:</strong> Official Use Only
          </span>
        </div>
      </div>

      <div className="advisory-form-container">
        <form className="advisory-form">
          <div className="form-grid">
            <div className="form-section">
              <h3>Advisory Details</h3>
              
              <div className="form-group">
                <label className="form-label">Advisory Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={advisoryForm.title}
                  onChange={(e) => handleFormChange('title', e.target.value)}
                  placeholder="Enter advisory title..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Severity Level</label>
                  <select
                    className="form-select"
                    value={advisoryForm.severity}
                    onChange={(e) => handleFormChange('severity', e.target.value)}
                  >
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={advisoryForm.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select
                    className="form-select"
                    value={advisoryForm.priority}
                    onChange={(e) => handleFormChange('priority', e.target.value)}
                  >
                    <option value="routine">Routine</option>
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                    <option value="immediate">Immediate</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Advisory Description</label>
                <textarea
                  className="form-textarea"
                  rows="6"
                  value={advisoryForm.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  placeholder="Detailed description of the advisory including current conditions, expected developments, and safety recommendations..."
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Valid Until</label>
                <input
                  type="datetime-local"
                  className="form-input"
                  value={advisoryForm.validUntil}
                  onChange={(e) => handleFormChange('validUntil', e.target.value)}
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Distribution & Targeting</h3>

              <div className="form-group">
                <label className="form-label">Target Agencies</label>
                <div className="checkbox-grid">
                  {agencies.map(agency => (
                    <label key={agency} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={advisoryForm.targetAgencies.includes(agency)}
                        onChange={(e) => handleArrayChange('targetAgencies', agency, e.target.checked)}
                      />
                      <span>{agency}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Languages</label>
                <div className="checkbox-row">
                  {['english', 'hindi', 'tamil', 'telugu', 'malayalam', 'kannada'].map(lang => (
                    <label key={lang} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={advisoryForm.languages.includes(lang)}
                        onChange={(e) => handleArrayChange('languages', lang, e.target.checked)}
                      />
                      <span>{lang.charAt(0).toUpperCase() + lang.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Affected Areas</label>
                <textarea
                  className="form-textarea"
                  rows="3"
                  placeholder="List specific areas, districts, or coordinates..."
                  value={advisoryForm.affectedAreas.join('\n')}
                  onChange={(e) => handleFormChange('affectedAreas', e.target.value.split('\n'))}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="action-btn secondary">
              Save as Draft
            </button>
            <button type="button" className="action-btn warning">
              Preview Advisory
            </button>
            <button type="button" className="action-btn critical">
              Issue Official Advisory
            </button>
          </div>
        </form>

        <div className="advisory-preview">
          <h3>Advisory Preview</h3>
          <div className="preview-content">
            <div className="official-header">
              <div className="govt-seal">🏛️</div>
              <div className="header-text">
                <h4>Government of India</h4>
                <p>Indian National Centre for Ocean Information Services</p>
                <p>Ministry of Earth Sciences</p>
              </div>
            </div>

            <div className="advisory-body">
              <div className="advisory-meta">
                <span className={`severity-indicator ${advisoryForm.severity}`}>
                  {advisoryForm.severity.toUpperCase()} PRIORITY
                </span>
                <span className="issue-time">
                  Issued: {new Date().toLocaleString()}
                </span>
              </div>

              <h2 className="advisory-title">
                {advisoryForm.title || 'Advisory Title'}
              </h2>

              <div className="advisory-description">
                {advisoryForm.description || 'Advisory description will appear here...'}
              </div>

              <div className="advisory-footer">
                <p><strong>Valid Until:</strong> {advisoryForm.validUntil || 'Not specified'}</p>
                <p><strong>For official use by:</strong> {advisoryForm.targetAgencies.join(', ') || 'All agencies'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Official Dashboard Component
const OfficialDashboard = () => {
  const [currentUser] = useState({
    name: 'Dr. Rajesh Kumar',
    role: 'Senior Scientific Officer',
    agency: 'INCOIS',
    clearanceLevel: 'Official',
    lastLogin: '2025-09-16 08:30:00'
  });

  const [activeSection, setActiveSection] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const handleLogout = () => {
    setIsAuthenticated(false);
    // In real implementation, clear tokens and redirect to login
    alert('Secure logout initiated. You will be redirected to the login page.');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDashboard />;
      case 'alerts':
        return <AlertManagement />;
      case 'monitoring':
        return <RealTimeMonitoring />;
      case 'advisories':
        return <AdvisoryIssuance />;
      default:
        return <OverviewDashboard />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="login-required">
        <div className="login-container">
          <div className="login-header">
            <div className="logo-icon"><div className="flame-icon" aria-hidden="true"></div></div>
            <h2>Samudra-Setu Official Dashboard</h2>
            <p>Secure Access Required</p>
          </div>
          <div className="login-form">
            <p>Please authenticate with your official credentials.</p>
            <button 
              className="login-btn"
              onClick={() => setIsAuthenticated(true)}
            >
              Official Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="official-dashboard">
      <SecureHeader user={currentUser} onLogout={handleLogout} />
      
      <div className="dashboard-layout">
        <NavigationSidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
        
        <main className="dashboard-main">
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
};

export default OfficialDashboard;
