import React from 'react';
import './Footer.css';

// Social Media Icons Component
const SocialIcons = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: '📘',
      url: 'https://facebook.com/resqmate',
      color: '#4267B2'
    },
    {
      name: 'Twitter',
      icon: '🐦',
      url: 'https://twitter.com/resqmate',
      color: '#1DA1F2'
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: 'https://instagram.com/resqmate',
      color: '#E4405F'
    }
  ];

  return (
    <div className="social-icons">
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.url}
          className="social-link"
          target="_blank"
          rel="noopener noreferrer"
          style={{ '--hover-color': social.color }}
        >
          <span className="social-icon">{social.icon}</span>
        </a>
      ))}
    </div>
  );
};

// Footer Column Component
const FooterColumn = ({ title, links }) => {
  return (
    <div className="footer-column">
      <h3 className="column-title">{title}</h3>
      <ul className="column-links">
        {links.map((link, index) => (
          <li key={index} className="column-link-item">
            <a href={link.url} className="column-link">
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Logo Section Component
const FooterLogo = () => {
  return (
    <div className="footer-logo-section">
      <div className="footer-logo">
        <div className="logo-icon">
          <div className="flame-icon">🔥</div>
        </div>
        <h2 className="brand-name">ResQ-Mate</h2>
      </div>
      <SocialIcons />
    </div>
  );
};

// Main Footer Component
const Footer = () => {
  const footerColumns = [
    {
      title: 'Join Us',
      links: [
        { text: 'Donate', url: '/donate' },
        { text: 'Volunteer', url: '/volunteer' },
        { text: 'Learn', url: '/learn' }
      ]
    },
    {
      title: 'Learn More',
      links: [
        { text: 'About us', url: '/about' },
        { text: 'FAQ', url: '/faq' },
        { text: 'Privacy Policy', url: '/privacy' },
        { text: 'Terms of Service', url: '/terms' }
      ]
    },
    {
      title: 'Improve us',
      links: [
        { text: 'Send Complaints', url: '/complaints' },
        { text: 'Send Queries', url: '/queries' }
      ]
    }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <FooterLogo />
          <div className="footer-columns">
            {footerColumns.map((column, index) => (
              <FooterColumn
                key={index}
                title={column.title}
                links={column.links}
              />
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">©2025 - ResQ.vercel.app</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
