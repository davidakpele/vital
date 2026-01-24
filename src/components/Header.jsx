import React from 'react';

const Header = ({ onMenuClick, sidebarOpen }) => {
  return (
    <header className="header">
      <div className="logo">
          <button className="mobile-menu-btn" onClick={onMenuClick}>
            {sidebarOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        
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
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>ACTIVE</span>
        </div>
        <button className="theme-toggle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>
        <div className="user-profile">
          <div className="user-info">
            <div className="user-name">Akinsola Jegede</div>
            <div className="user-role">Admin</div>
          </div>
          <div className="user-avatar">AJ</div>
        </div>
      </div>
    </header>
  );
};

export default Header;