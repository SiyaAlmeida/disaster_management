import React from 'react';
import Logo from './Logo';
import Navigation from './Navigation';
import AuthButtons from './AuthButtons';
import './Header.css';

const Header = ({ theme = 'light', onToggleTheme }) => {
  return (
    <header className="header">
      <div className="header-container">
        <Logo />
        <Navigation />
        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle theme"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '🌙' : '🌞'}
          </button>
          <AuthButtons />
        </div>
      </div>
    </header>
  );
};

export default Header;
