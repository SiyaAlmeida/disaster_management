import React, { useState, useRef, useEffect } from 'react';
import { addReport } from '../reportStore';
import './CrowdsourcedReporting.css';
import FloatingEmergencyButton from "./FloatingEmergencyButton";
// filepath: /Users/smithdcunha/Desktop/Disaster_Management/my-app/src/components/CrowdsourcedReporting.js

// Location Input Component
const LocationInput = ({ location, setLocation, onGetCurrentLocation }) => (
  <div className="form-group">
    <label className="form-label">
      <span className="label-icon">📍</span>
      Location
    </label>
    <div className="location-input-group">
      <input
        type="text"
        className="form-input location-input"
        placeholder="Enter location or coordinates"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <button type="button" className="location-btn" onClick={onGetCurrentLocation}>
        📍 Get Current Location
      </button>
    </div>
  </div>
);

// Hazard Category Selection Component
const HazardCategories = ({ selectedCategory, setSelectedCategory }) => {
  const categories = [
    { id: 'high-waves', name: 'High Waves', icon: '🌊', description: 'Unusually large or dangerous waves' },
    { id: 'strong-currents', name: 'Strong Currents', icon: '💨', description: 'Abnormal or dangerous water currents' },
    { id: 'coastal-erosion', name: 'Coastal Erosion', icon: '🏔', description: 'Beach or cliff erosion' },
    { id: 'debris', name: 'Marine Debris', icon: '🗑', description: 'Floating debris or pollution' },
    { id: 'wildlife', name: 'Marine Wildlife Alert', icon: '🐋', description: 'Stranded or distressed marine life' },
    { id: 'oil-spill', name: 'Oil Spill', icon: '⛽', description: 'Oil or chemical contamination' },
    { id: 'storm-surge', name: 'Storm Surge', icon: '⛈', description: 'Storm-related water surge' },
    { id: 'other', name: 'Other', icon: '❗', description: 'Other ocean-related hazards' }
  ];

  return (
    <div className="form-group">
      <label className="form-label">
        <span className="label-icon">⚠</span>
        Hazard Type
      </label>
      <div className="hazard-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`hazard-card ${selectedCategory === category.id ? 'selected' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <div className="hazard-icon">{category.icon}</div>
            <h4 className="hazard-name">{category.name}</h4>
            <p className="hazard-description">{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// File Upload Component
const FileUpload = ({ files, setFiles }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="form-group">
      <label className="form-label">
        <span className="label-icon">📷</span>
        Photos & Videos (Optional)
      </label>
      <div className="file-upload-area">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="file-input-hidden"
        />
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <div className="upload-icon">📁</div>
          <p className="upload-text">Click to upload photos or videos</p>
          <p className="upload-subtext">Supports JPG, PNG, MP4, MOV files</p>
        </div>
        {files.length > 0 && (
          <div className="file-preview-grid">
            {files.map((file, index) => (
              <div key={index} className="file-preview">
                <div className="file-info">
                  <span className="file-icon">
                    {file.type.startsWith('image/') ? '🖼' : '🎥'}
                  </span>
                  <span className="file-name">{file.name}</span>
                </div>
                <button type="button" className="remove-file-btn" onClick={() => removeFile(index)}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Severity Level Component
const SeverityLevel = ({ severity, setSeverity }) => {
  const levels = [
    { id: 'low', name: 'Low', color: '#28a745', description: 'Minor concern, non-urgent' },
    { id: 'moderate', name: 'Moderate', color: '#ffc107', description: 'Moderate risk, attention needed' },
    { id: 'high', name: 'High', color: '#fd7e14', description: 'Significant risk, urgent attention' },
    { id: 'critical', name: 'Critical', color: '#dc3545', description: 'Immediate danger, emergency response' }
  ];

  return (
    <div className="form-group">
      <label className="form-label">
        <span className="label-icon">⚡</span>
        Severity Level
      </label>
      <div className="severity-options">
        {levels.map((level) => (
          <button
            key={level.id}
            type="button"
            className={`severity-btn ${severity === level.id ? 'selected' : ''}`}
            style={{
              '--severity-color': level.color,
              backgroundColor: severity === level.id ? level.color : 'transparent',
              borderColor: level.color,
              color: severity === level.id ? 'white' : level.color
            }}
            onClick={() => setSeverity(level.id)}
          >
            <span className="severity-name">{level.name}</span>
            <span className="severity-desc">{level.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Reporting Form Component
const DRAFT_KEY = 'reportDraft_v1';

const ReportingForm = () => {
  const [formData, setFormData] = useState({
    location: '',
    hazardType: '',
    severity: '',
    description: '',
    contactInfo: '',
    files: []
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load draft on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData({ ...formData, ...parsed, files: [] });
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Autosave draft
  useEffect(() => {
    const { files, ...serializable } = formData;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(serializable));
  }, [formData]);

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData((prev) => ({
            ...prev,
            location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          }));
        },
        () => {
          alert('Unable to get current location. Please enter manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Convert first image to data URL for demo distribution
    let media = null;
    if (formData.files && formData.files[0]) {
      media = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(formData.files[0]);
      });
    }

    const payload = {
      location: formData.location,
      type: formData.hazardType || 'other',
      severity: formData.severity || 'moderate',
      description: formData.description,
      contact: formData.contactInfo || '',
      media,
      source: 'Samudra-Setu - Public',
      timestamp: new Date().toISOString(),
      status: 'new'
    };

    addReport(payload);
    alert('Report submitted. Authorities and community feed updated.');
    setFormData({
      location: '',
      hazardType: '',
      severity: '',
      description: '',
      contactInfo: '',
      files: []
    });
    localStorage.removeItem(DRAFT_KEY);
    setIsSubmitting(false);
  };

  // Background sync stub when coming online
  useEffect(() => {
    const onOnline = () => {
      const pending = localStorage.getItem(DRAFT_KEY);
      if (pending) {
        console.log('Background sync: draft present, keep saved for user confirmation.');
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, []);

  return (
    <form className="reporting-form" onSubmit={handleSubmit}>
      <LocationInput
        location={formData.location}
        setLocation={(location) => setFormData((prev) => ({ ...prev, location }))}
        onGetCurrentLocation={handleGetCurrentLocation}
      />

      <HazardCategories
        selectedCategory={formData.hazardType}
        setSelectedCategory={(hazardType) => setFormData((prev) => ({ ...prev, hazardType }))}
      />

      <SeverityLevel
        severity={formData.severity}
        setSeverity={(severity) => setFormData((prev) => ({ ...prev, severity }))}
      />

      <div className="form-group">
        <label className="form-label">
          <span className="label-icon">📝</span>
          Description
        </label>
        <textarea
          className="form-textarea"
          placeholder="Describe the hazard in detail..."
          value={formData.description}
          onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
          rows={4}
          required
        />
      </div>

      <FileUpload
        files={formData.files}
        setFiles={(files) => setFormData((prev) => ({ ...prev, files }))}
      />

      <div className="form-group">
        <label className="form-label">
          <span className="label-icon">📞</span>
          Contact Information (Optional)
        </label>
        <input
          type="text"
          className="form-input"
          placeholder="Your phone number or email"
          value={formData.contactInfo}
          onChange={(e) => setFormData((prev) => ({ ...prev, contactInfo: e.target.value }))}
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={isSubmitting || !formData.hazardType || !formData.description}
        >
          {isSubmitting ? 'Submitting Report...' : '📤 Submit Hazard Report'}
        </button>
      </div>
    </form>
  );
};

// Recent Reports Component
const RecentReports = () => {
  const recentReports = [
    { id: 1, type: 'High Waves', location: 'Marina Beach, Chennai', severity: 'high', time: '2 hours ago', status: 'Verified' },
    { id: 2, type: 'Coastal Erosion', location: 'Kovalam Beach, Kerala', severity: 'moderate', time: '5 hours ago', status: 'Under Review' },
    { id: 3, type: 'Strong Currents', location: 'Goa Beaches', severity: 'critical', time: '1 day ago', status: 'Action Taken' }
  ];

  return (
    <div className="recent-reports">
      <h3 className="section-title">Recent Reports</h3>
      <div className="reports-list">
        {recentReports.map((report) => (
          <div key={report.id} className="report-card">
            <div className="report-header">
              <span className="report-type">{report.type}</span>
              <span className={`severity-badge ${report.severity}`}>{report.severity}</span>
            </div>
            <div className="report-location">📍 {report.location}</div>
            <div className="report-footer">
              <span className="report-time">⏰ {report.time}</span>
              <span className={`status-badge ${report.status.toLowerCase().replace(' ', '-')}`}>
                {report.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Component
const CrowdsourcedReporting = () => (
  <div className="crowdsourced-reporting">
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Report Ocean Hazard</h1>
        <p className="page-subtitle">
          Help protect coastal communities by reporting ocean hazards in your area.
        </p>
      </div>
      <div className="content-grid">
        <div className="form-section">
          <div className="form-container">
            <ReportingForm />
          </div>
        </div>
        <div className="sidebar-section">
          <RecentReports />
          <div className="help-section">
            <h3 className="section-title">Need Help?</h3>
            <div className="help-content">
              <p>If this is an emergency, call your local emergency services immediately.</p>
              <div className="emergency-contacts">
                <div className="contact-item">
                  <span className="contact-icon">🚨</span> Emergency: 108
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🌊</span> Coast Guard: 1554
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <FloatingEmergencyButton />
  </div>
);

export default CrowdsourcedReporting;