import React from 'react';
import AccountCard from './AccountCard';

const MainContent = ({ accounts, loading }) => {
  return (
    <main className="main-content">
      {/* 1. Breadcrumb Navigation */}
      <div className="breadcrumb">
        <span>Settings</span>
        <span className="separator">›</span>
        <span>Settlement Accounts</span>
      </div>

      {/* 2. Page Title & Primary Action */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settlement Accounts</h1>
          <p className="page-description">
            Manage the bank accounts where your settlements are paid out.
          </p>
        </div>
        <button className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add New Account
        </button>
      </div>

      {/* 3. Global Information Banner */}
      <div className="info-banner">
        <div className="info-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
        </div>
        <div className="info-content">
          <h3 className="info-title">About Settlement Accounts</h3>
          <p className="info-text">
            Settlement accounts are external bank accounts where you receive payouts from your wallet. 
            Ensure the account name matches your registered business name to avoid delays. Changes to 
            settlement accounts may require additional verification.
          </p>
        </div>
      </div>

      <div className="content-wrapper">
        <div className="accounts-section">
          {/* Section Header with "Loaded" Badge */}
          <div className="section-header-row">
            <h2 className="section-title">Your Linked Accounts</h2>
          </div>
          
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading accounts...</p>
            </div>
          ) : accounts && accounts.length > 0 ? (
            /* DATA FOUND: Show Grid */
            <div className="accounts-grid">
              {accounts.map(account => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          ) : (
            /* DATA EMPTY: Show Empty State Message */
            <div className="empty-state-container">
              <div className="empty-state-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 21h18M3 10h18M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>
                </svg>
              </div>
              <h3>No accounts found</h3>
              <p>You haven't added any settlement accounts yet. Click the button above to get started.</p>
            </div>
          )}
        </div>

        {/* 4. Side Support Card */}
        <div className="help-card">
          <h3 className="help-title">Need help?</h3>
          <p className="help-text">
            Having trouble adding an account or receiving settlements?
          </p>
          <button className="btn-secondary">Contact Support</button>
        </div>
      </div>

      <footer className="footer">
        © 2026 VitalSwap Inc. All rights reserved. Privacy · Terms
      </footer>
    </main>
  );
};

export default MainContent;