import React from 'react';
import { BrowserRouter as Router, Route, Routes, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import './App.css'; // Import global styles
import styles from './components/Navbar.module.css';
import Register from './pages/Register';
import Login from './pages/Login';
import AddEntry from './pages/AddEntry';
import PastEntries from './pages/PastEntries';
import Dashboard from './pages/Dashboard';
import Insights from './pages/Insights';
import Profile from './pages/Profile';

import { useAuth } from './context/AuthContext';

function AppContent() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const location = useLocation(); 
  console.log("Current Pathname:", location.pathname);

  const handleLogout = () => {
    logout(); // Call the logout function from AuthContext
    navigate('/login'); // Redirect to login page
  };

  return (
    <>
      {!(location.pathname === '/' || location.pathname.startsWith('/login') || location.pathname.startsWith('/register')) ? (
        <nav className={styles.navbar}>

          <div className={styles.navLinks}>
            {user ? (
              <>
                <NavLink /* Dashboard */ className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="/dashboard">Dashboard</NavLink>
                <NavLink /* Add Entry */ className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="/add-entry">Add Entry</NavLink>
                <NavLink /* Insights */ className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="/insights">Insights</NavLink>
                <NavLink /* Past Entries */ className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="/past-entries">Past Entries</NavLink>
              </>
            ) : (
              <>
                <Link to="/login" className={styles.navLink}>Login</Link>
                <Link to="/register" className={styles.navLink}>Register</Link>
              </>
            )}
          </div>

          {user && ( // Profile Section
            <div className={styles.profileSection}>
              <NavLink /* Profile Link/Icon */ to="/profile" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}>
                <div className={styles.profileIcon}> {user.displayName ? user.displayName.charAt(0).toUpperCase() : '?'} </div>
              </NavLink>
              <span>{user.displayName}</span>
              <a href="#!" onClick={handleLogout} className={styles.logoutLink}> Logout </a>
            </div>
          )}
        </nav> 
      ) : null}
      

      {/* --- Main Content Area --- */}
      <div className="container">
        {/* Define all the application routes */}
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-entry" element={<AddEntry />} />
          <Route path="/past-entries" element={<PastEntries />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/profile" element={<Profile />} />
          {/* Default route redirects to Login */}
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}

// The main App component that sets up the Router
function App() {
  return (
    // BrowserRouter provides routing capabilities to the app
    <Router>
      {/* AppContent contains the actual layout and routing logic */}
      <AppContent />
    </Router>
  );
}

export default App;