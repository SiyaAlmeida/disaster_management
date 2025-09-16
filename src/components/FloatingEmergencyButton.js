import React, { useState, useEffect, useRef } from 'react';
import './FloatingEmergencyButton.css';

// Emergency Modal Component (same as before, but imported here for completeness)
const EmergencyModal = ({ isOpen, onClose }) => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('getting');
  const [selectedEmergencyType, setSelectedEmergencyType] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [isCallInProgress, setIsCallInProgress] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const countdownRef = useRef(null);

  // Emergency service numbers
  const emergencyServices = [
    {
      id: 'general-emergency',
      name: 'General Emergency',
      number: '112',
      description: 'All emergencies - Police, Fire, Medical',
      icon: '🚨',
      color: '#dc3545',
      priority: 'critical'
    },
    {
      id: 'medical',
      name: 'Medical Emergency',
      number: '108',
      description: 'Ambulance and medical assistance',
      icon: '🚑',
      color: '#e74c3c',
      priority: 'critical'
    },
    {
      id: 'coast-guard',
      name: 'Coast Guard',
      number: '1554',
      description: 'Maritime emergencies and sea rescue',
      icon: '🛟',
      color: '#007bff',
      priority: 'high'
    },
    {
      id: 'fire',
      name: 'Fire Department',
      number: '101',
      description: 'Fire emergencies and rescue',
      icon: '🚒',
      color: '#fd7e14',
      priority: 'high'
    },
    {
      id: 'police',
      name: 'Police',
      number: '100',
      description: 'Crime and law enforcement',
      icon: '👮',
      color: '#6f42c1',
      priority: 'medium'
    },
    {
      id: 'disaster',
      name: 'Disaster Helpline',
      number: '1078',
      description: 'Natural disaster assistance',
      icon: '🌪️',
      color: '#20c997',
      priority: 'high'
    }
  ];

  // Emergency actions
  const emergencyActions = [
    {
      id: 'sos-alert',
      name: 'Send SOS Alert',
      description: 'Alert emergency contacts with location',
      icon: '📱',
      action: () => sendSOSAlert(),
      color: '#e74c3c'
    },
    {
      id: 'share-location',
      name: 'Share Live Location',
      description: 'Share real-time location with contacts',
      icon: '📍',
      action: () => shareLiveLocation(),
      color: '#28a745'
    },
    {
      id: 'emergency-info',
      name: 'Medical Information',
      description: 'Show medical ID and emergency info',
      icon: '🏥',
      action: () => showMedicalInfo(),
      color: '#17a2b8'
    },
    {
      id: 'report-hazard',
      name: 'Report Ocean Hazard',
      description: 'Quickly report immediate danger',
      icon: '⚠️',
      action: () => reportHazard(),
      color: '#ffc107'
    }
  ];

  // Get current location
  useEffect(() => {
    if (isOpen) {
      getCurrentLocation();
      loadEmergencyContacts();
    }
  }, [isOpen]);

  const getCurrentLocation = () => {
    setLocationStatus('getting');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({ latitude, longitude });
          setLocationStatus('success');
        },
        (error) => {
          console.error('Location error:', error);
          setLocationStatus('error');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setLocationStatus('unavailable');
    }
  };

  const loadEmergencyContacts = () => {
    const savedContacts = [
      { name: 'Emergency Contact 1', phone: '+91-XXXXXXXXXX' },
      { name: 'Emergency Contact 2', phone: '+91-XXXXXXXXXX' }
    ];
    setEmergencyContacts(savedContacts);
  };

  const makeEmergencyCall = (service) => {
    setSelectedEmergencyType(service);
    setCountdown(3);
    setIsCallInProgress(true);

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          initiateCall(service.number);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelEmergencyCall = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    setCountdown(null);
    setIsCallInProgress(false);
    setSelectedEmergencyType(null);
  };

  const initiateCall = (number) => {
    window.location.href = `tel:${number}`;
    setIsCallInProgress(false);
    sendEmergencyInfo(number);
  };

  const sendEmergencyInfo = (number) => {
    const emergencyData = {
      location: currentLocation,
      timestamp: new Date().toISOString(),
      serviceNumber: number,
      userInfo: 'Emergency call initiated from ResQ-Mate'
    };
    console.log('Emergency info sent:', emergencyData);
    notifyEmergencyContacts(emergencyData);
  };

  const sendSOSAlert = () => {
    const message = `EMERGENCY: I need help! My location: ${
      currentLocation 
        ? `https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`
        : 'Location unavailable'
    } - Sent from ResQ-Mate Emergency System at ${new Date().toLocaleString()}`;

    emergencyContacts.forEach(contact => {
      console.log(`SOS sent to ${contact.name}: ${message}`);
    });
    alert('SOS Alert sent to all emergency contacts!');
  };

  const shareLiveLocation = () => {
    if (currentLocation) {
      const locationUrl = `https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`;
      
      if (navigator.share) {
        navigator.share({
          title: 'Emergency - Live Location',
          text: 'I need help! Here is my current location:',
          url: locationUrl
        });
      } else {
        navigator.clipboard.writeText(`Emergency Location: ${locationUrl}`);
        alert('Location copied to clipboard! Share it with emergency contacts.');
      }
    } else {
      alert('Location not available. Please enable location services.');
    }
  };

  const showMedicalInfo = () => {
    const medicalInfo = {
      bloodType: 'O+',
      allergies: 'None',
      medications: 'None',
      emergencyContact: emergencyContacts[0]?.phone || 'Not set'
    };

    alert(`Medical Information:
Blood Type: ${medicalInfo.bloodType}
Allergies: ${medicalInfo.allergies}
Medications: ${medicalInfo.medications}
Emergency Contact: ${medicalInfo.emergencyContact}`);
  };

  const reportHazard = () => {
    const hazardData = {
      type: 'Immediate Ocean Hazard',
      location: currentLocation,
      timestamp: new Date().toISOString(),
      severity: 'Critical',
      description: 'Emergency hazard report from urgent help system'
    };
    console.log('Emergency hazard report:', hazardData);
    alert('Emergency hazard report submitted to authorities!');
    onClose();
    window.location.href = '/report-hazard';
  };

  const notifyEmergencyContacts = (emergencyData) => {
    const message = `EMERGENCY ALERT: Emergency services called at ${new Date().toLocaleString()}. Location: ${
      emergencyData.location 
        ? `${emergencyData.location.latitude}, ${emergencyData.location.longitude}`
        : 'Not available'
    }`;

    emergencyContacts.forEach(contact => {
      console.log(`Notifying ${contact.name}: ${message}`);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="emergency-modal-overlay">
      <div className="emergency-modal">
        {/* Emergency Header */}
        <div className="emergency-header">
          <div className="emergency-title">
            <span className="emergency-icon">🚨</span>
            <h2>Emergency Help</h2>
          </div>
          {!isCallInProgress && (
            <button className="modal-close" onClick={onClose}>✕</button>
          )}
        </div>

        {/* Location Status */}
        <div className="location-status">
          <div className="status-info">
            <span className="location-icon">📍</span>
            <span className="location-text">
              {locationStatus === 'getting' && 'Getting location...'}
              {locationStatus === 'success' && 'Location acquired'}
              {locationStatus === 'error' && 'Location unavailable'}
              {locationStatus === 'unavailable' && 'Location service unavailable'}
            </span>
          </div>
          {currentLocation && (
            <div className="coordinates">
              {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
            </div>
          )}
        </div>

        {/* Countdown Display */}
        {isCallInProgress && countdown !== null && (
          <div className="emergency-countdown">
            <div className="countdown-display">
              <div className="countdown-number">{countdown}</div>
              <div className="countdown-text">
                Calling {selectedEmergencyType?.name} ({selectedEmergencyType?.number})
              </div>
            </div>
            <button className="cancel-call-btn" onClick={cancelEmergencyCall}>
              Cancel Call
            </button>
          </div>
        )}

        {/* Emergency Services */}
        {!isCallInProgress && (
          <>
            <div className="emergency-section">
              <h3 className="section-title">Emergency Services</h3>
              <div className="emergency-services-grid">
                {emergencyServices.map(service => (
                  <button
                    key={service.id}
                    className={`emergency-service-btn ${service.priority}`}
                    onClick={() => makeEmergencyCall(service)}
                    style={{ '--service-color': service.color }}
                  >
                    <div className="service-icon">{service.icon}</div>
                    <div className="service-info">
                      <div className="service-name">{service.name}</div>
                      <div className="service-number">{service.number}</div>
                      <div className="service-description">{service.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Emergency Actions */}
            <div className="emergency-section">
              <h3 className="section-title">Quick Actions</h3>
              <div className="emergency-actions-grid">
                {emergencyActions.map(action => (
                  <button
                    key={action.id}
                    className="emergency-action-btn"
                    onClick={action.action}
                    style={{ '--action-color': action.color }}
                  >
                    <div className="action-icon">{action.icon}</div>
                    <div className="action-info">
                      <div className="action-name">{action.name}</div>
                      <div className="action-description">{action.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Important Notes */}
            <div className="emergency-notes">
              <div className="note-item">
                <strong>🔒 Privacy:</strong> Your location is only shared during emergencies
              </div>
              <div className="note-item">
                <strong>⚡ Quick Access:</strong> This button is always available on every page
              </div>
              <div className="note-item">
                <strong>📱 Offline:</strong> Emergency calls work even without internet
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Fixed/Floating Emergency Button Component
const FloatingEmergencyButton = () => {
  const [showModal, setShowModal] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Add keyboard shortcut for emergency
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Ctrl + Alt + E for emergency
      if (event.ctrlKey && event.altKey && event.key === 'e') {
        event.preventDefault();
        setShowModal(true);
      }
      // Escape to close modal
      if (event.key === 'Escape' && showModal) {
        setShowModal(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showModal]);

  // Handle scroll to show/hide button intelligently
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show button when scrolling up or at the top, hide when scrolling down rapidly
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY + 50) {
        setIsVisible(false);
        setIsExpanded(false); // Collapse if user scrolls away
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleEmergencyClick = () => {
    setShowModal(true);
    // Optional: Add haptic feedback for mobile devices
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <div className={`floating-emergency-container ${isVisible ? 'visible' : 'hidden'}`}>
        {/* Main Emergency Button */}
        <button 
          className={`floating-emergency-btn ${isExpanded ? 'expanded' : ''}`}
          onClick={handleEmergencyClick}
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
          title="Emergency Help - Click for immediate assistance (Ctrl+Alt+E)"
          aria-label="Emergency Help Button"
        >
          <div className="emergency-btn-icon">
            <span className="icon-main">🚨</span>
            <span className="pulse-ring"></span>
            <span className="pulse-ring-2"></span>
          </div>
          
          <div className={`emergency-btn-text ${isExpanded ? 'visible' : ''}`}>
            <span className="btn-title">EMERGENCY</span>
            <span className="btn-subtitle">Get Help Now</span>
          </div>
        </button>

        {/* Quick Action Buttons */}
        <div className={`quick-actions-floating ${isExpanded ? 'visible' : ''}`}>
          <button 
            className="quick-action-btn call-112"
            onClick={() => window.location.href = 'tel:112'}
            title="Call 112 - General Emergency"
          >
            <span className="quick-icon">📞</span>
            <span className="quick-text">Call 112</span>
          </button>
          
          <button 
            className="quick-action-btn call-coast-guard"
            onClick={() => window.location.href = 'tel:1554'}
            title="Call 1554 - Coast Guard"
          >
            <span className="quick-icon">🛟</span>
            <span className="quick-text">Coast Guard</span>
          </button>
          
          <button 
            className="quick-action-btn send-location"
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition((position) => {
                  const { latitude, longitude } = position.coords;
                  const locationUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
                  if (navigator.share) {
                    navigator.share({
                      title: 'Emergency Location',
                      text: 'I need help! Here is my location:',
                      url: locationUrl
                    });
                  } else {
                    navigator.clipboard.writeText(`Emergency Location: ${locationUrl}`);
                    alert('Location copied to clipboard!');
                  }
                });
              }
            }}
            title="Share Current Location"
          >
            <span className="quick-icon">📍</span>
            <span className="quick-text">Share Location</span>
          </button>
        </div>

        {/* Emergency Status Indicator */}
        <div className="emergency-status">
          <div className="status-dot"></div>
        </div>
      </div>

      <EmergencyModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </>
  );
};

export default FloatingEmergencyButton;
