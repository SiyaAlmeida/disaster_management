import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DisasterPreparedness.css';

// Header Component (consistent with theme)
const Header = () => {
  const navigate = useNavigate();
  const location = window.location.pathname;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Community Bulletin', path: '/community' },
    { name: 'Previous Disasters', path: '/disasters' },
    { name: 'AI Chat', path: '/ai-chat' },
    { name: 'Disaster Preparedness', path: '/disaster-preparedness' }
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

// Emergency Alert Banner Component
const EmergencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="emergency-banner">
      <div className="banner-content">
        <div className="banner-icon">🚨</div>
        <div className="banner-text">
          <strong>Emergency:</strong> If you are experiencing an immediate ocean hazard emergency, 
          call <strong>108 (Emergency Services)</strong> or <strong>1554 (Coast Guard)</strong> immediately.
        </div>
        <button 
          className="banner-close"
          onClick={() => setIsVisible(false)}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

// Quick Action Cards Component
const QuickActionCards = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Report Hazard',
      description: 'Report ocean hazards in your area',
      icon: '📍',
      color: '#e74c3c',
      action: () => navigate('/report-hazard')
    },
    {
      title: 'Emergency Contacts',
      description: 'Access emergency contact numbers',
      icon: '📞',
      color: '#dc3545',
      action: () => document.getElementById('emergency-contacts').scrollIntoView()
    },
    {
      title: 'Evacuation Routes',
      description: 'Find your evacuation routes',
      icon: '🚶‍♂️',
      color: '#fd7e14',
      action: () => document.getElementById('evacuation-planning').scrollIntoView()
    },
    {
      title: 'Safety Checklist',
      description: 'Download safety checklist PDF',
      icon: '📋',
      color: '#28a745',
      action: () => alert('Safety checklist download initiated')
    }
  ];

  return (
    <div className="quick-actions">
      <h3 className="quick-actions-title">Quick Actions</h3>
      <div className="quick-actions-grid">
        {quickActions.map((action, index) => (
          <button
            key={index}
            className="quick-action-card"
            onClick={action.action}
            style={{ '--card-color': action.color }}
          >
            <div className="action-icon">{action.icon}</div>
            <h4 className="action-title">{action.title}</h4>
            <p className="action-description">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Hazard-specific Safety Guide Component
const HazardSafetyGuide = ({ hazard, isActive, onToggle }) => {
  const hazardData = {
    tsunami: {
      icon: '🌊',
      name: 'Tsunami',
      color: '#007bff',
      before: [
        'Know if you live in a tsunami hazard area - check local evacuation maps',
        'Learn the warning signs: earthquake, loud ocean roar, unusual water behavior',
        'Identify safe locations at least 100 feet above sea level or 1 mile inland',
        'Plan multiple evacuation routes from home, work, and school',
        'Practice evacuation routes with your family regularly',
        'Keep emergency supplies: water, food, flashlight, radio, first aid kit',
        'Register for community warning systems and alerts'
      ],
      during: [
        'If you feel earthquake shaking, DROP, COVER, and HOLD ON first',
        'Move immediately to higher ground if you see warning signs',
        'Do NOT wait for official warnings - natural signs are your first alert',
        'Move on foot if possible - roads may be congested or damaged',
        'Stay away from beaches, harbors, and low-lying coastal areas',
        'If in water, grab something that floats like a life jacket or debris',
        'If in a boat at sea, head to deep water away from shore'
      ],
      after: [
        'Stay on high ground - tsunamis come in multiple waves',
        'Do not return to danger areas until officials declare it safe',
        'Be aware that waves may continue for hours',
        'Listen to emergency radio for official updates',
        'Avoid walking in moving water or debris-filled areas',
        'Check for injuries and provide first aid if trained',
        'Report emergencies to authorities immediately'
      ]
    },
    stormSurge: {
      icon: '⛈️',
      name: 'Storm Surge',
      color: '#6f42c1',
      before: [
        'Monitor weather forecasts and hurricane tracking systems',
        'Know your elevation above sea level and distance from coast',
        'Understand your evacuation zone designation',
        'Prepare emergency kit: water, non-perishable food, medications',
        'Secure or move outdoor items that could become projectiles',
        'Fill bathtubs and containers with fresh water',
        'Charge all electronic devices and have backup power'
      ],
      during: [
        'Evacuate immediately if ordered by authorities',
        'Stay indoors and away from windows during the storm',
        'Move to upper floors if water begins entering your home',
        'Do NOT attempt to drive through flooded roads',
        'Avoid using candles - use flashlights for lighting',
        'Listen to battery-powered radio for emergency updates',
        'Call for help only if you have a life-threatening emergency'
      ],
      after: [
        'Do not return home until authorities say it is safe',
        'Be cautious of standing water - it may be contaminated',
        'Check for structural damage before entering buildings',
        'Document damage with photos for insurance claims',
        'Use generators outdoors only to prevent carbon monoxide poisoning',
        'Boil water until authorities confirm it is safe to drink',
        'Report utility damage to appropriate companies'
      ]
    },
    highWaves: {
      icon: '🌊',
      name: 'High Waves',
      color: '#17a2b8',
      before: [
        'Check marine weather forecasts before beach activities',
        'Learn to identify dangerous wave conditions',
        'Know the locations of lifeguard stations',
        'Never turn your back on the ocean',
        'Teach children about ocean safety and rip currents',
        'Wear proper flotation devices when needed',
        'Have emergency contact numbers programmed in your phone'
      ],
      during: [
        'Stay well away from the water\'s edge during high wave conditions',
        'Do not attempt to photograph waves from dangerous locations',
        'If caught by a wave, try to stay calm and swim parallel to shore',
        'Look for escape routes to higher ground',
        'Stay off piers, jetties, and rocks during rough conditions',
        'Keep children close and under constant supervision',
        'Heed all lifeguard warnings and beach closure signs'
      ],
      after: [
        'Continue to stay away from the water until conditions improve',
        'Be aware that dangerous conditions may persist after storms pass',
        'Check for beach erosion and changed coastal features',
        'Report any injuries or incidents to lifeguards or authorities',
        'Clean and treat any cuts from debris or coral',
        'Monitor weather reports for continued hazardous conditions',
        'Share your experience to help educate others'
      ]
    },
    coastalErosion: {
      icon: '🏔️',
      name: 'Coastal Erosion',
      color: '#fd7e14',
      before: [
        'Assess your property\'s vulnerability to erosion',
        'Install erosion control measures like seawalls or vegetation',
        'Keep important documents in waterproof containers',
        'Consider flood and erosion insurance coverage',
        'Create defensible space between structures and cliff edges',
        'Monitor local erosion reports and warnings',
        'Develop evacuation plans for structures at risk'
      ],
      during: [
        'Stay away from unstable cliffs and eroded areas',
        'Do not attempt to retrieve items from dangerous areas',
        'Report significant erosion to local authorities',
        'Evacuate structures if foundations are threatened',
        'Document erosion damage with photos from safe locations',
        'Avoid walking on beaches with active cliff erosion',
        'Keep pets and children away from eroded areas'
      ],
      after: [
        'Have qualified professionals assess structural stability',
        'Do not rebuild in the same location without expert advice',
        'Implement long-term erosion control strategies',
        'Work with local authorities on community erosion plans',
        'Consider relocation if erosion risk remains high',
        'Report damage to insurance companies promptly',
        'Support beach nourishment and protection projects'
      ]
    },
    marineDebris: {
      icon: '🗑️',
      name: 'Marine Debris',
      color: '#6c757d',
      before: [
        'Learn to identify hazardous debris types',
        'Keep beaches and waterways clean through participation in cleanups',
        'Report large debris accumulations to authorities',
        'Prepare proper disposal methods for different debris types',
        'Educate family about the dangers of marine debris',
        'Keep emergency contact information handy',
        'Know the location of the nearest medical facilities'
      ],
      during: [
        'Do not handle unknown objects or containers',
        'Wear protective gloves and footwear when cleaning debris',
        'Avoid contact with potentially hazardous materials',
        'Keep children and pets away from debris areas',
        'Use proper tools for debris removal',
        'Report hazardous materials to environmental authorities',
        'Take photos of significant debris for reporting'
      ],
      after: [
        'Properly dispose of collected debris according to local guidelines',
        'Clean and disinfect any tools used in cleanup',
        'Monitor the area for additional debris accumulation',
        'Report successful cleanup efforts to local authorities',
        'Seek medical attention if exposed to harmful substances',
        'Participate in community recovery and prevention efforts',
        'Share cleanup experiences to educate others'
      ]
    },
    oilSpill: {
      icon: '⛽',
      name: 'Oil Spills',
      color: '#343a40',
      before: [
        'Know the signs of oil spills: sheen on water, petroleum odor',
        'Keep emergency contact numbers for spill reporting',
        'Avoid areas known to be prone to oil spills',
        'Have protective equipment available: gloves, masks',
        'Learn about oil spill health effects',
        'Keep windows and doors sealed-ready during spill events',
        'Know evacuation routes in case of large spills'
      ],
      during: [
        'Avoid direct contact with oil or contaminated water',
        'Stay upwind from oil spill areas to avoid fumes',
        'Keep children and pets away from contaminated areas',
        'Do not attempt to clean wildlife - contact professionals',
        'Report spills immediately to Coast Guard (1554)',
        'Seek medical attention if you feel ill from exposure',
        'Follow all official evacuation orders'
      ],
      after: [
        'Do not return to affected areas until declared safe',
        'Avoid consuming seafood from contaminated waters',
        'Clean contaminated clothing separately from other items',
        'Monitor air quality reports in affected areas',
        'Seek medical evaluation if you had direct exposure',
        'Participate in authorized cleanup efforts only',
        'Report long-term health effects to health authorities'
      ]
    }
  };

  const currentHazard = hazardData[hazard];
  if (!currentHazard) return null;

  return (
    <div className="hazard-guide">
      <button 
        className={`hazard-header ${isActive ? 'active' : ''}`}
        onClick={onToggle}
        style={{ '--hazard-color': currentHazard.color }}
      >
        <div className="hazard-info">
          <span className="hazard-icon">{currentHazard.icon}</span>
          <span className="hazard-name">{currentHazard.name}</span>
        </div>
        <div className="toggle-icon">
          {isActive ? '▼' : '▶'}
        </div>
      </button>

      {isActive && (
        <div className="hazard-content">
          <div className="safety-phases">
            <div className="safety-phase">
              <h4 className="phase-title">
                <span className="phase-icon">🔍</span>
                Before - Preparation
              </h4>
              <ul className="safety-list">
                {currentHazard.before.map((item, index) => (
                  <li key={index} className="safety-item">
                    <span className="item-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="safety-phase">
              <h4 className="phase-title">
                <span className="phase-icon">⚡</span>
                During - Response
              </h4>
              <ul className="safety-list">
                {currentHazard.during.map((item, index) => (
                  <li key={index} className="safety-item critical">
                    <span className="item-check">⚠️</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="safety-phase">
              <h4 className="phase-title">
                <span className="phase-icon">🔄</span>
                After - Recovery
              </h4>
              <ul className="safety-list">
                {currentHazard.after.map((item, index) => (
                  <li key={index} className="safety-item">
                    <span className="item-check">📋</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Emergency Contacts Component
const EmergencyContacts = () => {
  const contacts = [
    {
      category: 'National Emergency Services',
      contacts: [
        { name: 'Emergency Services', number: '108', description: 'Medical, Fire, Police emergency' },
        { name: 'Indian Coast Guard', number: '1554', description: 'Maritime emergencies and rescue' },
        { name: 'National Disaster Response Force', number: '108', description: 'Disaster response and rescue' }
      ]
    },
    {
      category: 'Weather & Ocean Monitoring',
      contacts: [
        { name: 'INCOIS (Indian National Centre for Ocean Information Services)', number: '040-23886047', description: 'Ocean conditions and tsunami warnings' },
        { name: 'India Meteorological Department (IMD)', number: '011-24681409', description: 'Weather forecasts and cyclone warnings' },
        { name: 'National Centre for Medium Range Weather Forecasting', number: '0120-2718100', description: 'Extended weather forecasts' }
      ]
    },
    {
      category: 'State Disaster Management',
      contacts: [
        { name: 'Tamil Nadu SDMA', number: '044-28526008', description: 'Tamil Nadu disaster management' },
        { name: 'Kerala SDMA', number: '0471-2721566', description: 'Kerala disaster management' },
        { name: 'Goa SDMA', number: '0832-2419800', description: 'Goa disaster management' },
        { name: 'Maharashtra SDMA', number: '022-26593200', description: 'Maharashtra disaster management' }
      ]
    },
    {
      category: 'Medical Emergency',
      contacts: [
        { name: 'Medical Emergency', number: '108', description: '24/7 medical emergency services' },
        { name: 'Poison Control', number: '1066', description: 'Poisoning and chemical exposure' },
        { name: 'Mental Health Helpline', number: '1056', description: 'Mental health crisis support' }
      ]
    }
  ];

  return (
    <div id="emergency-contacts" className="emergency-contacts-section">
      <h3 className="section-title">
        <span className="title-icon">📞</span>
        Emergency Contacts
      </h3>
      <div className="contacts-grid">
        {contacts.map((category, index) => (
          <div key={index} className="contact-category">
            <h4 className="category-title">{category.category}</h4>
            <div className="contact-list">
              {category.contacts.map((contact, contactIndex) => (
                <div key={contactIndex} className="contact-item">
                  <div className="contact-header">
                    <span className="contact-name">{contact.name}</span>
                    <a href={`tel:${contact.number}`} className="contact-number">
                      {contact.number}
                    </a>
                  </div>
                  <p className="contact-description">{contact.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Emergency Kit Checklist Component
const EmergencyKit = () => {
  const [checkedItems, setCheckedItems] = useState(new Set());

  const kitItems = [
    {
      category: 'Basic Supplies',
      items: [
        'Water - 1 gallon per person per day for at least 3 days',
        'Non-perishable food for at least 3 days',
        'Manual can opener',
        'Battery-powered or hand-crank radio',
        'Flashlight and extra batteries',
        'First aid kit',
        'Whistle for signaling help',
        'Dust masks and plastic sheeting',
        'Moist towelettes and garbage bags',
        'Cell phone with chargers and backup battery'
      ]
    },
    {
      category: 'Important Documents',
      items: [
        'Copies of insurance policies',
        'Identification documents',
        'Bank account records',
        'Emergency contact information',
        'Medical records and medications',
        'Waterproof container for documents',
        'Cash and credit cards',
        'Maps of local area with evacuation routes'
      ]
    },
    {
      category: 'Special Needs',
      items: [
        'Infant formula and diapers',
        'Pet food and supplies',
        'Prescription medications',
        'Eyeglasses and contact lenses',
        'Personal hygiene items',
        'Matches in waterproof container',
        'Paper and pencil',
        'Books, games, or activities for children'
      ]
    },
    {
      category: 'Tools & Safety Items',
      items: [
        'Multi-purpose tool/Swiss Army knife',
        'Emergency flares',
        'Life jackets or flotation devices',
        'Rope or paracord',
        'Duct tape',
        'Plastic tarps',
        'Work gloves',
        'Safety goggles',
        'N95 face masks',
        'Emergency blankets'
      ]
    }
  ];

  const toggleItem = (category, itemIndex) => {
    const itemId = `${category}-${itemIndex}`;
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(itemId)) {
      newCheckedItems.delete(itemId);
    } else {
      newCheckedItems.add(itemId);
    }
    setCheckedItems(newCheckedItems);
  };

  return (
    <div className="emergency-kit-section">
      <h3 className="section-title">
        <span className="title-icon">🎒</span>
        Emergency Kit Checklist
      </h3>
      <div className="kit-progress">
        <div className="progress-info">
          <span>Progress: {checkedItems.size} items prepared</span>
        </div>
      </div>
      <div className="kit-categories">
        {kitItems.map((category, categoryIndex) => (
          <div key={categoryIndex} className="kit-category">
            <h4 className="kit-category-title">{category.category}</h4>
            <div className="kit-items">
              {category.items.map((item, itemIndex) => {
                const itemId = `${category.category}-${itemIndex}`;
                const isChecked = checkedItems.has(itemId);
                return (
                  <label key={itemIndex} className={`kit-item ${isChecked ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleItem(category.category, itemIndex)}
                    />
                    <span className="checkmark">✓</span>
                    <span className="item-text">{item}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Evacuation Planning Component
const EvacuationPlanning = () => {
  return (
    <div id="evacuation-planning" className="evacuation-section">
      <h3 className="section-title">
        <span className="title-icon">🚶‍♂️</span>
        Evacuation Planning
      </h3>
      <div className="evacuation-content">
        <div className="evacuation-steps">
          <div className="evacuation-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Know Your Risk Zone</h4>
              <p>Determine if you live in a tsunami, storm surge, or flood-prone area. Check local hazard maps and elevation levels.</p>
              <ul>
                <li>Find your elevation above sea level</li>
                <li>Check distance from the coastline</li>
                <li>Identify local evacuation zones</li>
                <li>Understand community warning systems</li>
              </ul>
            </div>
          </div>

          <div className="evacuation-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Plan Multiple Routes</h4>
              <p>Identify at least three different evacuation routes from your home, workplace, and children's schools.</p>
              <ul>
                <li>Primary route - fastest to high ground</li>
                <li>Secondary route - alternative if primary blocked</li>
                <li>Tertiary route - walking route if vehicles unusable</li>
                <li>Practice routes during different times and weather</li>
              </ul>
            </div>
          </div>

          <div className="evacuation-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Choose Safe Destinations</h4>
              <p>Identify safe locations that are high enough and far enough from danger zones.</p>
              <ul>
                <li>At least 100 feet (30 meters) above sea level</li>
                <li>Or at least 1 mile (1.6 km) inland</li>
                <li>Sturdy buildings that can withstand impact</li>
                <li>Community evacuation centers</li>
              </ul>
            </div>
          </div>

          <div className="evacuation-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Create Family Plan</h4>
              <p>Ensure everyone in your family knows the plan and how to communicate during emergencies.</p>
              <ul>
                <li>Designate out-of-state contact person</li>
                <li>Plan meeting locations for family members</li>
                <li>Practice evacuation drills regularly</li>
                <li>Include pets in evacuation planning</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="evacuation-tips">
          <h4>Evacuation Tips</h4>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">🏃‍♀️</div>
              <h5>Act Quickly</h5>
              <p>You may have only minutes to evacuate safely. Don't delay.</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">🚗</div>
              <h5>Transportation</h5>
              <p>Plan to evacuate on foot if roads are congested or damaged.</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">🎒</div>
              <h5>Go Bag Ready</h5>
              <p>Keep emergency supplies packed and ready to grab quickly.</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">📱</div>
              <h5>Stay Connected</h5>
              <p>Keep mobile phones charged and have backup power sources.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Disaster Preparedness Component
const DisasterPreparedness = () => {
  const [activeHazard, setActiveHazard] = useState('tsunami');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const hazards = ['tsunami', 'stormSurge', 'highWaves', 'coastalErosion', 'marineDebris', 'oilSpill'];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="disaster-preparedness-page">
      <Header />
      <EmergencyBanner />
      
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">Be Always Disaster Ready</h1>
          <p className="page-subtitle">
            Comprehensive ocean hazard safety information and preparedness guidelines 
            to protect you and your family from coastal dangers.
          </p>
        </div>

        <QuickActionCards />

        <div className="content-section">
          <h2 className="content-title">
            <span className="content-icon">🌊</span>
            Ocean Hazard Safety Guides
          </h2>
          <p className="content-description">
            Click on each hazard type to learn specific safety measures and preparedness steps.
            These guidelines are based on recommendations from NDMA, INCOIS, and international safety organizations.
          </p>
          
          <div className="hazards-list">
            {hazards.map(hazard => (
              <HazardSafetyGuide
                key={hazard}
                hazard={hazard}
                isActive={activeHazard === hazard}
                onToggle={() => setActiveHazard(activeHazard === hazard ? null : hazard)}
              />
            ))}
          </div>
        </div>

        <EmergencyKit />
        <EvacuationPlanning />
        <EmergencyContacts />

        <div className="additional-resources">
          <h3 className="section-title">
            <span className="title-icon">📚</span>
            Additional Resources
          </h3>
          <div className="resources-grid">
            <div className="resource-card">
              <h4>Download Safety Guides</h4>
              <p>Get printable versions of all safety guides</p>
              <button className="resource-btn">Download PDF</button>
            </div>
            <div className="resource-card">
              <h4>Mobile Apps</h4>
              <p>Essential emergency and weather apps for your phone</p>
              <button className="resource-btn">View Apps</button>
            </div>
            <div className="resource-card">
              <h4>Community Training</h4>
              <p>Find local disaster preparedness training programs</p>
              <button className="resource-btn">Find Training</button>
            </div>
            <div className="resource-card">
              <h4>Report Hazards</h4>
              <p>Help the community by reporting ocean hazards</p>
              <button className="resource-btn" onClick={() => window.location.href = '/report-hazard'}>
                Report Now
              </button>
            </div>
          </div>
        </div>
      </main>

      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          ↑ Top
        </button>
      )}
    </div>
  );
};

export default DisasterPreparedness;

