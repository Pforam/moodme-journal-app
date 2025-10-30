import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './NewUserDashboard.module.css'; 

function NewUserDashboard() {
    const { user } = useAuth();
    return (
  // --- APPLY CONTAINER CLASS ---
  <div className={styles.dashboardContainer}>
    {/* --- APPLY HEADING CLASSES --- */}
    <h1 className={styles.welcomeHeading}>Welcome, {user?.displayName || 'User'}!</h1>
    <p className={styles.subHeading}>Share with us, how are you feeling today?</p>

    {/* --- APPLY GRID LAYOUT --- */}
    <div className={styles.layoutGrid}>

      {/* Today's Mood Card */}
      <div className={`${styles.statBox} ${styles.todayCard}`}>
        <h2>Today's Mood</h2>
        <h3 className={styles.placeholderValue}>-</h3> 
        <Link to="/add-entry">
          <button>Add Entry</button>
        </Link>
      </div>

      {/* Day Streak Card */}
      <div className={`${styles.statBox} ${styles.streakCard}`}>
        <h2>Day Streak</h2>
        <div className={`${styles.streakValue} ${styles.placeholderValue}`}>
          0 <span>🔥</span> 
        </div>
        <p>Get Started</p>
      </div>

      {/* Positive Days Card */}
      <div className={`${styles.statBox} ${styles.positiveCard}`}>
        <h2>Positive Days</h2>
        <h3 className={styles.placeholderValue}>0%</h3> 
      </div>

      {/* Average Mood Card */}
      <div className={`${styles.statBox} ${styles.averageCard}`}>
        <h2>Average Mood</h2>
        <h3 className={styles.placeholderValue}>- / 5</h3> 
      </div>

      {/* Chart Container (Placeholder) */}
      <div className={styles.chartContainer}>
        <h2>Mood Trends (Last 7 days)</h2>
        <div className={styles.chartPlaceholder}>
            <p>Your mood trends will appear here once you start adding entries.</p>
        </div>
      </div>

    </div> {/* End of layoutGrid */}
  </div> // End of dashboardContainer
);}
    export default NewUserDashboard;