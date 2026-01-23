import React from 'react';

const AccountCard = ({ account }) => {
  const isInternational = account.currency === "USD" || account.settlementType.includes("International");

  return (
    <div className="account-card">
      <div className="icon-column">
        <div className={`bank-logo-box ${isInternational ? 'intl-bg' : ''}`}>
          {isInternational ? (
            <svg className="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20"/>
            </svg>
          ) : (
            <svg className="icon-svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z"/>
            </svg>
          )}
        </div>
      </div>

      <div className="content-column">
        <div className="top-row">
          <div className="bank-meta">
            <h3 className="bank-name">{account.bankName}</h3>
            {account.isPrimary && <span className="primary-badge">PRIMARY</span>}
          </div>
          
          <div className="action-group">
            {!account.isPrimary && !isInternational && (
              <button className="set-primary-link">Set as Primary</button>
            )}
            
            <button className="icon-action" title="Edit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button className="icon-action" title="Delete">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </div>

        <p className="holder-name">{account.accountHolder}</p>

        <div className="number-row">
          <span className="acc-number">{account.accountNumber}</span>
          <button className="copy-btn">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
               <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
               <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
             </svg>
          </button>
          {account.currency === "USD" && <span className="currency-tag">USD</span>}
        </div>

        <div className="footer-status">
          <span className="verified-status">
            <span className="green-dot"></span> Verified
          </span>
          <span className="settlement-text">{account.settlementType}</span>
        </div>
      </div>

      <div className="watermark-bg">
        {isInternational ? (
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
             <circle cx="12" cy="12" r="10"/>
             <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20"/>
           </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z"/>
          </svg>
        )}
      </div>
    </div>
  );
};

export default AccountCard;