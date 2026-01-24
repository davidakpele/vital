import React, { useState } from 'react';

const Sidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState('settlement-accounts');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    },
    { 
      id: 'transactions', 
      label: 'Transactions',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
        <line x1="1" y1="10" x2="23" y2="10"/>
      </svg>
    },
    { 
      id: 'accounts', 
      label: 'Accounts',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      </svg>
    },
    { 
      id: 'payment-link', 
      label: 'Payment Link',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    }
  ];

  const configItems = [
    { id: 'general', label: 'General' },
    { id: 'profile-team', label: 'Profile & Team' },
    { id: 'settlement-accounts', label: 'Settlement Accounts' },
    { id: 'security', label: 'Security' }
  ];

  const handleItemClick = (id) => {
    setActiveItem(id);
    if (window.innerWidth <= 1000) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          <div className="menu-section">
            <h3 className="menu-title">MAIN MENU</h3>
            {menuItems.map(item => (
              <div
                key={item.id}
                className={`menu-item ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => handleItemClick(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="menu-section">
            <h3 className="menu-title">CONFIGURATION</h3>
            <div
              className={`menu-item ${settingsOpen ? 'active' : ''}`}
              onClick={() => setSettingsOpen(!settingsOpen)}
            >
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-6.243 0l-4.242 4.243m12.728 0l-4.242-4.243m-6.243 0l-4.243 4.243"/>
                </svg>
              </span>
              <span className="menu-label">Settings</span>
              <svg className={`chevron ${settingsOpen ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            {settingsOpen && (
              <div className="submenu">
                {configItems.map(item => (
                  <div
                    key={item.id}
                    className={`submenu-item ${activeItem === item.id ? 'active' : ''}`}
                    onClick={() => handleItemClick(item.id)}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            )}
            <div className="menu-item" onClick={() => handleItemClick('webhooks')}>
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </span>
              <span className="menu-label">Webhooks</span>
            </div>
            <div className="menu-item" onClick={() => handleItemClick('due-diligence')}>
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <span className="menu-label">Due Diligence</span>
            </div>
            <div className="menu-item" onClick={() => handleItemClick('api-docs')}>
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
              </span>
              <span className="menu-label">API Docs</span>
            </div>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="menu-item logout">
            <span className="menu-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </span>
            <span className="menu-label">Logout</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;