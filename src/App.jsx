import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Only fetch if we haven't fetched before
    if (!hasFetchedRef.current) {
      fetchAccounts();
      hasFetchedRef.current = true;
    }
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await fetch('https://vital-giip.onrender.com/api/accounts');
      const data = await response.json();
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAccounts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching accounts:', error);
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        sidebarOpen={sidebarOpen}
      />
      <div className="main-container">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <MainContent accounts={accounts} loading={loading} />
      </div>
    </div>
  );
};

export default App;