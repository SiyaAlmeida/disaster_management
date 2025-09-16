import React from 'react';
import Logo from './Logo';
import Navigation from './Navigation';
import AuthButtons from './AuthButtons';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Logo />
        <Navigation />
        <AuthButtons />
      </div>
    </header>
  );
};

export default Header;
