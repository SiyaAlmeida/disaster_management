import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './AIFeaturesPage.css';


// AI Status Indicator Component
const AIStatusIndicator = () => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [modelStatus, setModelStatus] = useState({
    riskPrediction: 'active',
    socialAnalytics: 'active',
    dataVerification: 'active',
    anomalyDetection: 'processing'
  });

  useEffect(() => {
    // Simulate AI processing
    const interval = setInterval(() => {
      setModelStatus(prev => ({
        ...prev,
        anomalyDetection: prev.anomalyDetection === 'processing' ? 'active' : 'processing'
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ai-status-panel">
      <h3 className="status-title">
        <span className="title-icon">🤖</span>
        AI Systems Status
      </h3>
      <div className="status-grid">
        <div className={`status-item ${modelStatus.riskPrediction}`}>
          <div className="status-indicator"></div>
          <span className="status-label">Risk Prediction Model</span>
          <span className="status-value">97.3% Accuracy</span>
        </div>
        <div className={`status-item ${modelStatus.socialAnalytics}`}>
          <div className="status-indicator"></div>
          <span className="status-label">Social Media Analytics</span>
          <span className="status-value">2.4k Posts/Min</span>
        </div>
        <div className={`status-item ${modelStatus.dataVerification}`}>
          <div className="status-indicator"></div>
          <span className="status-label">Data Verification</span>
          <span className="status-value">94.7% Confidence</span>
        </div>
        <div className={`status-item ${modelStatus.anomalyDetection}`}>
          <div className="status-indicator"></div>
          <span className="status-label">Anomaly Detection</span>
          <span className="status-value">
            {modelStatus.anomalyDetection === 'processing' ? 'Processing...' : 'Active'}
          </span>
        </div>
      </div>
    </div>
  );
};

// Predictive Risk Map Component
const PredictiveRiskMap = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [selectedHazards, setSelectedHazards] = useState(['tsunami', 'storm-surge', 'high-waves']);
  const [riskData, setRiskData] = useState({
    high: 12,
    moderate: 34,
    low: 89,
    minimal: 156
  });

  const hazardTypes = [
    { id: 'tsunami', name: 'Tsunami', color: '#dc3545', probability: 0.15 },
    { id: 'storm-surge', name: 'Storm Surge', color: '#6f42c1', probability: 0.34 },
    { id: 'high-waves', name: 'High Waves', color: '#007bff', probability: 0.67 },
    { id: 'coastal-erosion', name: 'Coastal Erosion', color: '#fd7e14', probability: 0.23 },
    { id: 'oil-spill', name: 'Oil Spill', color: '#343a40', probability: 0.08 },
    { id: 'marine-debris', name: 'Marine Debris', color: '#20c997', probability: 0.45 }
  ];

  const vulnerableAreas = [
    { name: 'Chennai Coast', risk: 'high', population: '2.1M', prediction: '85% Storm Surge Risk' },
    { name: 'Goa Beaches', risk: 'moderate', population: '650K', prediction: '67% High Waves' },
    { name: 'Kerala Backwaters', risk: 'moderate', population: '1.3M', prediction: '45% Coastal Erosion' },
    { name: 'Mumbai Harbor', risk: 'high', population: '3.2M', prediction: '78% Multi-Hazard Risk' },
    { name: 'Visakhapatnam Port', risk: 'low', population: '890K', prediction: '23% Marine Debris' }
  ];

  return (
    <div className="ai-feature-section predictive-map">
      <div className="feature-header">
        <h2 className="feature-title">
          <span className="feature-icon">🗺️</span>
          Predictive Risk Map
        </h2>
        <p className="feature-description">
          ML-powered hazard forecasting and vulnerability analysis using satellite data, 
          weather patterns, and historical incident data.
        </p>
      </div>

      <div className="map-controls-panel">
        <div className="control-group">
          <label className="control-label">Time Frame</label>
          <div className="time-selector">
            {['12h', '24h', '48h', '72h'].map(time => (
              <button
                key={time}
                className={`time-btn ${selectedTimeframe === time ? 'active' : ''}`}
                onClick={() => setSelectedTimeframe(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <label className="control-label">Hazard Layers</label>
          <div className="hazard-toggles">
            {hazardTypes.map(hazard => (
              <label key={hazard.id} className="hazard-toggle">
                <input
                  type="checkbox"
                  checked={selectedHazards.includes(hazard.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedHazards([...selectedHazards, hazard.id]);
                    } else {
                      setSelectedHazards(selectedHazards.filter(h => h !== hazard.id));
                    }
                  }}
                />
                <span className="toggle-marker" style={{ backgroundColor: hazard.color }}></span>
                <span className="toggle-label">{hazard.name}</span>
                <span className="probability-badge">{Math.round(hazard.probability * 100)}%</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="map-visualization">
        <div className="risk-map-container">
          <div className="risk-map">
            {/* Simulated risk zones */}
            <div className="risk-zone high-risk" style={{ top: '20%', left: '15%', width: '120px', height: '80px' }}>
              <div className="risk-label">Chennai Coast</div>
              <div className="risk-probability">85%</div>
            </div>
            <div className="risk-zone moderate-risk" style={{ top: '45%', left: '60%', width: '100px', height: '60px' }}>
              <div className="risk-label">Goa</div>
              <div className="risk-probability">67%</div>
            </div>
            <div className="risk-zone high-risk" style={{ top: '30%', left: '75%', width: '110px', height: '70px' }}>
              <div className="risk-label">Mumbai</div>
              <div className="risk-probability">78%</div>
            </div>
            <div className="risk-zone low-risk" style={{ top: '60%', left: '45%', width: '90px', height: '50px' }}>
              <div className="risk-label">Visakhapatnam</div>
              <div className="risk-probability">23%</div>
            </div>
          </div>

          <div className="map-legend">
            <h4>Risk Levels</h4>
            <div className="legend-items">
              <div className="legend-item">
                <div className="legend-color high-risk-color"></div>
                <span>High Risk (70-100%)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color moderate-risk-color"></div>
                <span>Moderate Risk (40-69%)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color low-risk-color"></div>
                <span>Low Risk (0-39%)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="vulnerability-analysis">
          <h3>Vulnerable Areas Analysis</h3>
          <div className="vulnerable-areas-list">
            {vulnerableAreas.map((area, index) => (
              <div key={index} className={`vulnerability-card ${area.risk}-vulnerability`}>
                <div className="area-info">
                  <h4 className="area-name">{area.name}</h4>
                  <div className="area-stats">
                    <span className="population">👥 {area.population}</span>
                    <span className={`risk-badge ${area.risk}-risk`}>{area.risk.toUpperCase()}</span>
                  </div>
                </div>
                <div className="prediction-info">
                  <span className="prediction-text">{area.prediction}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="prediction-metrics">
        <div className="metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-info">
            <span className="metric-label">Model Accuracy</span>
            <span className="metric-value">97.3%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🎯</div>
          <div className="metric-info">
            <span className="metric-label">Prediction Confidence</span>
            <span className="metric-value">94.7%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">⏱️</div>
          <div className="metric-info">
            <span className="metric-label">Last Update</span>
            <span className="metric-value">2 min ago</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🔄</div>
          <div className="metric-info">
            <span className="metric-label">Next Update</span>
            <span className="metric-value">15 min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Social Media Analytics Console Component
const SocialMediaAnalytics = () => {
  const [sentimentData, setSentimentData] = useState({
    urgent: 23,
    concerned: 156,
    informational: 432,
    neutral: 289
  });

  const [detectedImages, setDetectedImages] = useState([
    { id: 1, type: 'oil-spill', confidence: 94.7, location: 'Mumbai Harbor', time: '15 min ago' },
    { id: 2, type: 'high-waves', confidence: 89.3, location: 'Chennai Beach', time: '32 min ago' },
    { id: 3, type: 'coastal-erosion', confidence: 91.8, location: 'Goa Coast', time: '1 hour ago' },
    { id: 4, type: 'marine-debris', confidence: 87.2, location: 'Kerala Backwaters', time: '2 hours ago' }
  ]);

  const [trendingTopics, setTrendingTopics] = useState([
    { keyword: '#TsunamiAlert', mentions: 12450, sentiment: 'urgent', trend: 'up' },
    { keyword: '#CoastalSafety', mentions: 8930, sentiment: 'concerned', trend: 'up' },
    { keyword: '#OceanHazard', mentions: 5670, sentiment: 'informational', trend: 'stable' },
    { keyword: '#MarineDebris', mentions: 3240, sentiment: 'concerned', trend: 'down' },
    { keyword: '#StormSurge', mentions: 2180, sentiment: 'urgent', trend: 'up' }
  ]);

  return (
    <div className="ai-feature-section social-analytics">
      <div className="feature-header">
        <h2 className="feature-title">
          <span className="feature-icon">📱</span>
          Social Media Analytics Console
        </h2>
        <p className="feature-description">
          Real-time sentiment analysis and automated image recognition from social media platforms
          to identify emerging threats and community concerns.
        </p>
      </div>

      <div className="analytics-dashboard">
        <div className="sentiment-analysis">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">💭</span>
            Sentiment Analysis
          </h3>
          <div className="sentiment-chart">
            <div className="sentiment-bars">
              <div className="sentiment-bar urgent" style={{ height: `${(sentimentData.urgent / 500) * 100}%` }}>
                <span className="bar-label">Urgent</span>
                <span className="bar-value">{sentimentData.urgent}</span>
              </div>
              <div className="sentiment-bar concerned" style={{ height: `${(sentimentData.concerned / 500) * 100}%` }}>
                <span className="bar-label">Concerned</span>
                <span className="bar-value">{sentimentData.concerned}</span>
              </div>
              <div className="sentiment-bar informational" style={{ height: `${(sentimentData.informational / 500) * 100}%` }}>
                <span className="bar-label">Info</span>
                <span className="bar-value">{sentimentData.informational}</span>
              </div>
              <div className="sentiment-bar neutral" style={{ height: `${(sentimentData.neutral / 500) * 100}%` }}>
                <span className="bar-label">Neutral</span>
                <span className="bar-value">{sentimentData.neutral}</span>
              </div>
            </div>
          </div>
          <div className="sentiment-summary">
            <div className="summary-item urgent">
              <span className="summary-icon">🚨</span>
              <span className="summary-text">23 urgent posts require immediate attention</span>
            </div>
          </div>
        </div>

        <div className="image-recognition">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">🖼️</span>
            Automated Image Recognition
          </h3>
          <div className="detected-images-list">
            {detectedImages.map(image => (
              <div key={image.id} className="detected-image-item">
                <div className="image-type-icon">
                  {image.type === 'oil-spill' && '⛽'}
                  {image.type === 'high-waves' && '🌊'}
                  {image.type === 'coastal-erosion' && '🏔️'}
                  {image.type === 'marine-debris' && '🗑️'}
                </div>
                <div className="image-details">
                  <div className="image-type">{image.type.replace('-', ' ').toUpperCase()}</div>
                  <div className="image-metadata">
                    <span className="confidence">Confidence: {image.confidence}%</span>
                    <span className="location">📍 {image.location}</span>
                    <span className="timestamp">⏰ {image.time}</span>
                  </div>
                </div>
                <div className="action-buttons">
                  <button className="action-btn verify">Verify</button>
                  <button className="action-btn alert">Alert</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="trending-topics">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">📈</span>
            Trending Topics
          </h3>
          <div className="trending-list">
            {trendingTopics.map((topic, index) => (
              <div key={index} className="trending-item">
                <div className="topic-info">
                  <span className="topic-keyword">{topic.keyword}</span>
                  <span className="topic-mentions">{topic.mentions.toLocaleString()} mentions</span>
                </div>
                <div className="topic-metrics">
                  <span className={`sentiment-indicator ${topic.sentiment}`}></span>
                  <span className={`trend-indicator ${topic.trend}`}>
                    {topic.trend === 'up' && '↗️'}
                    {topic.trend === 'down' && '↘️'}
                    {topic.trend === 'stable' && '→'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="analytics-metrics">
        <div className="metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-info">
            <span className="metric-label">Posts Analyzed</span>
            <span className="metric-value">144.2k</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🖼️</div>
          <div className="metric-info">
            <span className="metric-label">Images Processed</span>
            <span className="metric-value">2.8k</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🎯</div>
          <div className="metric-info">
            <span className="metric-label">Detection Accuracy</span>
            <span className="metric-value">91.4%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">⚡</div>
          <div className="metric-info">
            <span className="metric-label">Processing Speed</span>
            <span className="metric-value">2.4k/min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Data Verification Engine Component
const DataVerificationEngine = () => {
  const [verificationQueue, setVerificationQueue] = useState([
    {
      id: 1,
      type: 'crowdsource',
      title: 'High Waves Reported at Marina Beach',
      confidence: 87.3,
      factors: ['User History: Good', 'Location Correlation: High', 'Weather Data: Matches'],
      status: 'pending',
      submittedBy: 'User #4521',
      timestamp: '10 min ago'
    },
    {
      id: 2,
      type: 'social-media',
      title: 'Oil Spill Images from Mumbai Harbor',
      confidence: 94.6,
      factors: ['Visual Recognition: High', 'Metadata: Valid', 'Cross-Reference: Confirmed'],
      status: 'verified',
      submittedBy: '@mumbaiwatch',
      timestamp: '25 min ago'
    },
    {
      id: 3,
      type: 'crowdsource',
      title: 'Coastal Erosion Report - Goa',
      confidence: 23.7,
      factors: ['User History: Poor', 'Location: Inconsistent', 'Similar Reports: None'],
      status: 'flagged',
      submittedBy: 'User #8934',
      timestamp: '1 hour ago'
    },
    {
      id: 4,
      type: 'official',
      title: 'Storm Surge Warning - Kerala',
      confidence: 98.9,
      factors: ['Official Source', 'Multi-sensor Data', 'Model Prediction: High'],
      status: 'verified',
      submittedBy: 'INCOIS',
      timestamp: '2 hours ago'
    }
  ]);

  const [anomalies, setAnomalies] = useState([
    { type: 'Location Mismatch', count: 12, severity: 'medium', description: 'Reports with inconsistent location data' },
    { type: 'Duplicate Reports', count: 8, severity: 'low', description: 'Multiple identical submissions from same user' },
    { type: 'Suspicious Timing', count: 3, severity: 'high', description: 'Reports submitted during impossible conditions' },
    { type: 'False Imagery', count: 5, severity: 'medium', description: 'Images not matching reported conditions' }
  ]);

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return '#28a745';
    if (confidence >= 60) return '#ffc107';
    if (confidence >= 40) return '#fd7e14';
    return '#dc3545';
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      verified: { color: '#28a745', text: 'VERIFIED' },
      pending: { color: '#ffc107', text: 'PENDING' },
      flagged: { color: '#dc3545', text: 'FLAGGED' },
      rejected: { color: '#6c757d', text: 'REJECTED' }
    };
    return statusMap[status] || statusMap.pending;
  };

  return (
    <div className="ai-feature-section data-verification">
      <div className="feature-header">
        <h2 className="feature-title">
          <span className="feature-icon">🔍</span>
          Data Verification Engine
        </h2>
        <p className="feature-description">
          AI-powered confidence scoring and anomaly detection to ensure data quality 
          and filter out false reports automatically.
        </p>
      </div>

      <div className="verification-dashboard">
        <div className="verification-queue">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">📋</span>
            Verification Queue
          </h3>
          <div className="queue-list">
            {verificationQueue.map(item => {
              const statusBadge = getStatusBadge(item.status);
              return (
                <div key={item.id} className={`verification-item ${item.status}`}>
                  <div className="item-header">
                    <div className="item-type-icon">
                      {item.type === 'crowdsource' && '👥'}
                      {item.type === 'social-media' && '📱'}
                      {item.type === 'official' && '🏛️'}
                    </div>
                    <div className="item-title">{item.title}</div>
                    <div className="confidence-score" style={{ color: getConfidenceColor(item.confidence) }}>
                      {item.confidence}%
                    </div>
                  </div>
                  
                  <div className="item-factors">
                    {item.factors.map((factor, index) => (
                      <span key={index} className="factor-tag">{factor}</span>
                    ))}
                  </div>
                  
                  <div className="item-footer">
                    <div className="item-metadata">
                      <span className="submitter">{item.submittedBy}</span>
                      <span className="timestamp">{item.timestamp}</span>
                    </div>
                    <div className="status-actions">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: statusBadge.color }}
                      >
                        {statusBadge.text}
                      </span>
                      {item.status === 'pending' && (
                        <div className="action-buttons">
                          <button className="verify-btn">✓</button>
                          <button className="flag-btn">⚠</button>
                          <button className="reject-btn">✕</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="anomaly-detection">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">🚨</span>
            Anomaly Detection
          </h3>
          <div className="anomaly-list">
            {anomalies.map((anomaly, index) => (
              <div key={index} className={`anomaly-item ${anomaly.severity}`}>
                <div className="anomaly-header">
                  <span className="anomaly-type">{anomaly.type}</span>
                  <span className="anomaly-count">{anomaly.count} cases</span>
                </div>
                <div className="anomaly-description">{anomaly.description}</div>
                <div className={`severity-indicator ${anomaly.severity}`}>
                  {anomaly.severity.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="confidence-distribution">
          <h3 className="dashboard-title">
            <span className="dashboard-icon">📊</span>
            Confidence Score Distribution
          </h3>
          <div className="confidence-chart">
            <div className="confidence-bars">
              <div className="confidence-bar very-high" style={{ height: '85%' }}>
                <span className="bar-label">90-100%</span>
                <span className="bar-count">142</span>
              </div>
              <div className="confidence-bar high" style={{ height: '70%' }}>
                <span className="bar-label">80-89%</span>
                <span className="bar-count">89</span>
              </div>
              <div className="confidence-bar medium" style={{ height: '45%' }}>
                <span className="bar-label">60-79%</span>
                <span className="bar-count">34</span>
              </div>
              <div className="confidence-bar low" style={{ height: '25%' }}>
                <span className="bar-label">40-59%</span>
                <span className="bar-count">18</span>
              </div>
              <div className="confidence-bar very-low" style={{ height: '15%' }}>
                <span className="bar-label">0-39%</span>
                <span className="bar-count">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="verification-metrics">
        <div className="metric-card">
          <div className="metric-icon">🔍</div>
          <div className="metric-info">
            <span className="metric-label">Reports Processed</span>
            <span className="metric-value">1,247</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">✅</div>
          <div className="metric-info">
            <span className="metric-label">Auto-Verified</span>
            <span className="metric-value">89.3%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">⚠️</div>
          <div className="metric-info">
            <span className="metric-label">Flagged Reports</span>
            <span className="metric-value">28</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">📈</div>
          <div className="metric-info">
            <span className="metric-label">Accuracy Rate</span>
            <span className="metric-value">94.7%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main AI Features Page Component
const AIFeaturesPage = () => {
  const [activeTab, setActiveTab] = useState('predictive-map');

  const tabs = [
    { id: 'predictive-map', name: 'Predictive Risk Map', icon: '🗺️' },
    { id: 'social-analytics', name: 'Social Media Analytics', icon: '📱' },
    { id: 'data-verification', name: 'Data Verification', icon: '🔍' }
  ];

  return (
    <div className="ai-features-page">
      
      
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">
            <span className="title-icon">🤖</span>
            AI-Powered Ocean Safety
          </h1>
          <p className="page-subtitle">
            Advanced machine learning systems for predictive analysis, social media monitoring, 
            and automated data verification to enhance ocean hazard management.
          </p>
        </div>

        <AIStatusIndicator />

        <div className="ai-features-tabs">
          <div className="tab-navigation">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-name">{tab.name}</span>
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'predictive-map' && <PredictiveRiskMap />}
            {activeTab === 'social-analytics' && <SocialMediaAnalytics />}
            {activeTab === 'data-verification' && <DataVerificationEngine />}
          </div>
        </div>

        <div className="ai-overview">
          <h2 className="overview-title">How Our AI Systems Work</h2>
          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon">🧠</div>
              <h3>Machine Learning Models</h3>
              <p>
                Our systems use advanced neural networks trained on historical ocean data, 
                satellite imagery, and weather patterns to predict hazards with 97.3% accuracy.
              </p>
            </div>
            <div className="overview-card">
              <div className="card-icon">🔄</div>
              <h3>Real-Time Processing</h3>
              <p>
                Data from multiple sources is processed in real-time using distributed computing 
                infrastructure to provide instant threat detection and analysis.
              </p>
            </div>
            <div className="overview-card">
              <div className="card-icon">📊</div>
              <h3>Multi-Source Integration</h3>
              <p>
                Our AI combines satellite data, weather forecasts, social media feeds, and 
                crowdsourced reports to create comprehensive situational awareness.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIFeaturesPage;
