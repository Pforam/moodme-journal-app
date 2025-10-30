// src/pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import setAuthToken from '../utils/setAuthToken';
import { useAuth } from '../context/AuthContext';
import styles from './Login.module.css';

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();
    const location = useLocation();

    const { email, password } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);

            // --- ADD THIS ONE NEW LINE ---
            // res.data is the { token, user } object from your server
            login(res.data);
            // --- END ADD ---

            navigate('/dashboard');

        } catch (err) {
            // If server sends an error (like "Invalid credentials")
            console.error(err.response.data);
            setError(err.response.data.msg || 'An error occurred. Please try again.');
        }
    };

    return (
        <div className={styles.loginPage}>

            {/* --- ADD WELCOME SECTION --- */}
            <div className={styles.welcomeSection}>

                <h1 className={styles.welcomeText}>Welcome back to MoodME!</h1>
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
                <form onSubmit={onSubmit} className={styles.loginForm}>
                    {/* Your existing form-groups for email and password are fine */}
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email (eg. abc@mail.com)"
                            name="email"
                            value={email}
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
                            value={password}
                            onChange={onChange}
                            required
                        />
                    </div>

                    {/* Forgot Password Link */}
                    <Link to="/forgot-password" className={styles.forgotPassword}> {/* Added Link */}
                        Forgot Password?
                    </Link>

                    {/* Add specific class to the submit button */}
                    <button type="submit" className={styles.loginButton}>
                        Sign In to MoodME
                    </button>
                </form>

                {error && <p className="error-message">{error}</p>}

            </div>
            {/* --- END CARD SECTION --- */}

        </div>
        // --- MODIFY RETURN END ---
    );
}

export default Login;