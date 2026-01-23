import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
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
      const response = await fetch('http://localhost:5000/api/accounts');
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
      <Header />
      <div className="main-container">
        <Sidebar />
        <MainContent accounts={accounts} loading={loading} />
      </div>
    </div>
  );
};

export default App;