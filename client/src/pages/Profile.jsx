// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Added useNavigate
import { useAuth } from '../context/AuthContext';
import styles from './Profile.module.css'; // Import styles

function Profile() {
  const { user, login } = useAuth();
  const navigate = useNavigate(); // Get navigate for Sign Out
  const [formData, setFormData] = useState({
    displayName: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [reminders, setReminders] = useState(true);
  const [privateMode, setPrivateMode] = useState(false);
  const [entries, setEntries] = useState([]);

  // On page load, fetch the user's current profile data and entries
  useEffect(() => {
    const loadPageData = async () => {
      try {
        // --- CRITICAL FIX: Explicitly use backend port for GET requests ---
        const profileRes = await axios.get('http://localhost:5000/api/profile');
        const entriesRes = await axios.get('http://localhost:5000/api/entries');
        // --- END CRITICAL FIX ---

        setFormData({
          displayName: profileRes.data.displayName,
          email: profileRes.data.email
        });

        setEntries(entriesRes.data);

      } catch (err) {
        console.error("Profile load failed:", err);
        // Clear data if loading fails, preventing controlled component errors
        setFormData({ displayName: user?.displayName || '', email: '' }); 
        setMessage("Error loading profile data. Please log in again.");
      } finally {
        setLoading(false);
      }
    };
    loadPageData();
  }, [user]); // Rerun if user context changes

  const { displayName, email } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // --- LOGIC FOR THE 'SAVE SETTINGS' BUTTON ---
  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      // --- CRITICAL FIX: Explicitly use backend port for PUT request ---
      const res = await axios.put('http://localhost:5000/api/profile', { displayName });
      // --- END CRITICAL FIX ---

      const updatedUser = res.data;
      const token = localStorage.getItem('token');
      login({ token, user: updatedUser });

      setMessage('Settings saved successfully!');
    } catch (err) {
      console.error("Settings save failed:", err.response?.data || err.message);
      setMessage('Failed to save settings.');
    }
  };

  // --- LOGIC FOR THE 'EXPORT JSON' BUTTON ---
  const handleExportJSON = () => {
    if (entries.length === 0) {
      alert("No entries to export!");
      return;
    }
    const jsonString = JSON.stringify(entries, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'moodme_export.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- LOGIC FOR THE 'SIGN OUT' BUTTON (used in JSX) ---
  const handleSignOut = () => {
      logout();
      navigate('/login');
  };


  if (loading) {
    return <h2>Loading profile...</h2>;
  }

  return (
    <div className={styles.pageWrapper}>
      {/* Header and Sign Out Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 className={styles.pageHeading}>Profile & Settings</h1>
          <p className={styles.pageSubHeading}>Customize your mood tracking experience</p>
        </div>
        
      </div>

      {/* --- 1. Profile Information Section --- */}
      <div className={`${styles.sectionCard} ${styles.infoCard}`}>
        <h2 className={styles.sectionTitle}>Profile Information</h2>
        <form onSubmit={onSubmit} className={styles.profileForm}>
          <div className="form-group">
            <label>Display Name</label>
            <input
              type="text"
              name="displayName"
              value={displayName}
              onChange={onChange}
              placeholder="Enter your name (eg. Jane)"
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              placeholder="Enter your email (eg. abc@mail.com)"
              disabled
            />
          </div>
        </form>
      </div>

      {/* --- 2. Preferences Section --- */}
      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Preferences</h2>

        <div className={styles.preferencesContainer}>
          {/* Dark Mode Toggle */}
          <div className="pref-item">
            <label>Dark Mode</label>
            <span style={{ fontSize: '20px', color: 'var(--color-text-light)' }}>Switch to dark theme</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={isDarkMode}
                onChange={() => setIsDarkMode(!isDarkMode)}
              />
              <span className="slider"></span>
            </label>
          </div>

          {/* Daily Reminders Toggle */}
          <div className="pref-item">
            <label>Daily Reminders</label>
            <span style={{ fontSize: '20px', color: 'var(--color-text-light)' }}>Get notified to log your mood</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={reminders}
                onChange={() => setReminders(!reminders)}
              />
              <span className="slider"></span>
            </label>
          </div>

          {/* Private Mode Toggle */}
          <div className="pref-item">
            <label>Private Mode</label>
            <span style={{ fontSize: '20px', color: 'var(--color-text-light)' }}>Switch for your privacy time</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={privateMode}
                onChange={() => setPrivateMode(!privateMode)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* --- 3. Data Export Section --- */}
      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Data Export</h2>
        <p>Download your mood journal data.</p>

        <div className={styles.exportGrid}>
          {/* JSON Button (Functional) */}
          <button type="button" onClick={handleExportJSON} className={`${styles.exportButton} ${styles.jsonButton}`}>
            Export as JSON
          </button>
          
          <button type="button" disabled className={`${styles.exportButton} ${styles.pdfButton}`}>
            Export as PDF
          </button>
          
          <button type="button" disabled className={`${styles.exportButton} ${styles.csvButton}`}>
            Export as CSV
          </button>
        </div>
      </div>

      {/* --- Final Save Button (Now linked to the form above) --- */}
      <div className={styles.saveSettingsButtonContainer}>
        {/* We use type="button" here and call onSubmit() to submit the form above, 
           as placing a submit button outside its form is complex React-wise. */}
        <button type="button" onClick={onSubmit} className={`${styles.saveSettingsButton} btn-primary`}>
          Save Settings
        </button>
      </div>
      {message && <p className="error-message">{message}</p>}
    </div>
  );
}

export default Profile;