// src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import setAuthToken from '../utils/setAuthToken';
import { useAuth } from '../context/AuthContext';
import styles from './Register.module.css';

function Register() {
    // --- State ---
    // This state will hold what the user types into the form
    const [formData, setFormData] = useState({
        displayName: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState(''); // To store any error messages

    // Get the navigate function from react-router-dom
    const navigate = useNavigate();
    const { login } = useAuth();
    const location = useLocation();

    // --- Handlers ---
    // This function updates the state every time the user types
    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // This function runs when the user clicks "Create Account"
    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // --- CORRECT ENDPOINT FOR REGISTRATION ---
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);

            // This calls the global context to save the token and user data
            login(res.data);

            navigate('/dashboard');

        } catch (err) {
            console.error(err.response.data);
            setError(err.response.data.msg || 'An error occurred. Please try again.');
        }
    };

    return (
        // --- MODIFY RETURN START ---
        <div className={styles.registerPage}>

            {/* --- ADD WELCOME SECTION (No Logo) --- */}
            <div className={styles.welcomeSection}>
                <h1 className={styles.welcomeText}>Welcome to MoodME!</h1>
            </div>
            {/* --- END WELCOME SECTION --- */}

            {/* --- CARD SECTION --- */}
            <div className={styles.card}>

                <p className={styles.tagline}>
                    Track your emotions, understand yourself
                </p>

                <div className={styles.toggleButtons}>
                    {/* Link to Login (conditionally active) */}
                    <Link
                        to="/login"
                        className={`${styles.toggleButton} ${location.pathname.startsWith('/login') ? styles.active : ''}`}
                    >
                        Sign In
                    </Link>
                    {/* Link to Register (conditionally active) */}
                    <Link
                        to="/register"
                        className={`${styles.toggleButton} ${location.pathname.startsWith('/register') ? styles.active : ''}`}
                    >
                        Register
                    </Link>
                </div>

                {/* Apply class to the form */}
                <form onSubmit={onSubmit} className={styles.registerForm}>
                    {/* Your existing form-groups for displayName, email, password */}
                    <div className="form-group">
                        <label>Display Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name (eg. Jane)"
                            name="displayName"
                            value={formData.displayName}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email (eg. abc@mail.com)"
                            name="email"
                            value={formData.email}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            name="password"
                            value={formData.password}
                            onChange={onChange}
                            minLength="6"
                            required
                        />
                    </div>

                    {/* Add specific class to the submit button */}
                    <button type="submit" className={styles.registerButton}>
                        Create Account
                    </button>
                </form>

                {error && <p className="error-message">{error}</p>}

            </div>
            {/* --- END CARD SECTION --- */}

        </div>
        // --- MODIFY RETURN END ---
    );
}

export default Register;