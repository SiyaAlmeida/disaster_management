import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Community Bulletin', path: '/community' },
    { name: 'Official Dashboard', path: '/dashboard' },
    { name: 'AI Chat', path: '/aifeatures' },
    { name: 'HelpForm', path: '/help' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {navItems.map((item, index) => (
          <li key={index} className="nav-item">
            <button 
              onClick={() => handleNavigation(item.path)}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              aria-label={`Navigate to ${item.name}`}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
