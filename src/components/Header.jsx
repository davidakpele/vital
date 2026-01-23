import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          width="12" 
          height="12"
        >
          <path d="M7 10l-4-4 4-4" />
          <path d="M3 6h18" />
          <path d="M17 14l4 4-4 4" />
          <path d="M21 18H3" />
        </svg>
      </div>
        <span className="logo-text">VitalSwap</span>
      </div>
      <div className="header-right">
        <span className="status-badge">
          <span className="status-dot"></span>
          ACTIVE
        </span>
        <button className="theme-toggle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">Akinsola Jegede</span>
            <span className="user-role">Admin</span>
          </div>
          <div className="user-avatar">AJ</div>
        </div>
      </div>
    </header>
  );
};

export default Header;