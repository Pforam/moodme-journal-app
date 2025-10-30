import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NewUserDashboard from '../components/NewUserDashboard';
import MainDashboard from '../components/MainDashboard';

function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // This runs once when the page loads
  useEffect(() => {
    const getEntries = async () => {
      try {
        // Fetch all the user's entries
        const res = await axios.get('http://localhost:5000/api/entries');
        setEntries(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load your data. Please try logging in again.');
      } finally {
        setLoading(false);
      }
    };
    
    getEntries();
  }, []);

  // Show a loading message
  if (loading) {
    return <h2>Loading your dashboard...</h2>;
  }
  
  // Show an error message
  if (error) {
    return <h2 className="error-message">{error}</h2>;
  }

  if (entries.length === 0) {
    return <NewUserDashboard />;
  } else {
    // We pass 'entries' as a prop so we can use it for stats in Part 2
    return <MainDashboard entries={entries} />;
  }
}

export default Dashboard;