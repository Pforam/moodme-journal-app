import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

import styles from './Insights.module.css';

// 1. Define Sentiment Groups
const sentimentGroups = {
    positive: ['Ecstatic', 'Joyful', 'Happy', 'Content', 'Good', 'Calm'],
    neutral: ['Okay', 'Meh', 'Worried', 'Tired'],
    negative: ['Sad', 'Frustrated', 'Angry', 'Furious', 'Anxious', 'Awful']
};

// 2. Helper function to calculate percentages
const calculateSentiment = (entries) => {
    const total = entries.length;
    if (total === 0) return { positive: 0, neutral: 0, negative: 0 };

    let positiveCount = 0;
    let neutralCount = 0;
    let negativeCount = 0;

    entries.forEach(entry => {
        if (sentimentGroups.positive.includes(entry.mood)) {
            positiveCount++;
        } else if (sentimentGroups.neutral.includes(entry.mood)) {
            neutralCount++;
        } else if (sentimentGroups.negative.includes(entry.mood)) {
            negativeCount++;
        }
    });

    return {
        positive: Math.round((positiveCount / total) * 100),
        neutral: Math.round((neutralCount / total) * 100),
        negative: Math.round((negativeCount / total) * 100)
    };
};

// 3. Helper function to count tags (Now corrected)
const calculateTagCloud = (entries) => {
    const tagCounts = {};
    entries.forEach(entry => {
        if (entry.tags) {
            // entry.tags is already an array from AddEntry.jsx
            entry.tags.forEach(tag => {
                const cleanTag = tag.trim();
                if (cleanTag) {
                    tagCounts[cleanTag] = (tagCounts[cleanTag] || 0) + 1;
                }
            });
        }
    });

    return Object.entries(tagCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
};


// 4. Helper function for dynamic message (Now corrected)
const getInsightMessage = (sentiment) => {
    if (sentiment.positive > 50) {
        return "You're having mostly positive days! Keep it up!";
    } else if (sentiment.negative > sentiment.positive && sentiment.negative > 30) {
        // Corrected logic: Check if negative is DOMINANT AND significant (>30%)
        return "It looks like you're facing some tough emotions. Take a moment for yourself!";
    } else {
        return "Your mood has been balanced recently. Keep tracking to find your trends!";
    }
};

// --- COMPONENT ---

function Insights() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const getEntries = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/entries');
                setEntries(res.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load insights. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        getEntries();
    }, []);

    if (loading) {
        return <h2>Loading your insights...</h2>;
    }

    if (error) {
        return <h2 className="error-message">{error}</h2>;
    }

    if (entries.length === 0) {
        return (
            <div className={styles.pageWrapper}>
                <h1>Your Mood Insights</h1>
                <p>You don't have any entries yet! Add some moods to see your insights.</p>
            </div>
        );
    }

    // Run Calculations: These variables are local to the component's render cycle
    const sentiment = calculateSentiment(entries);
    const topTags = calculateTagCloud(entries);
    const insightMessage = getInsightMessage(sentiment); // Now uses the correct logic


    // 1. Create a "map" of sentiments by date for the calendar
    const sentimentMap = {};
    entries.forEach(entry => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        const dateString = entryDate.toISOString();

        if (!sentimentMap[dateString]) {
            if (sentimentGroups.positive.includes(entry.mood)) {
                sentimentMap[dateString] = 'positive';
            } else if (sentimentGroups.neutral.includes(entry.mood)) {
                sentimentMap[dateString] = 'neutral';
            } else {
                sentimentMap[dateString] = 'negative';
            }
        }
    });

    // 2. Calendar Tile Content
    const getTileContent = ({ date, view }) => {
        if (view === 'month') {
            const dateString = date.toISOString();
            const sentimentResult = sentimentMap[dateString];

            if (sentimentResult) {
                // Returns the dot placeholder
                return <div className={`dot ${sentimentResult}-dot`}></div>;
            }
        }
        return null;
    };

    return (
        <div className={styles.pageWrapper}>
            <h1 className={styles.pageHeading}>Your Mood Insights</h1>
            <p className={styles.pageSubHeading}>Discover patterns and trends, {user?.displayName}!</p>

            {/* --- 1. Mood Calendar --- */}
            <div className={styles.insightCard}>
                <h2 className={styles.sectionTitle}>Mood Calendar</h2>
                <div className="calendar-container">
                    <Calendar tileContent={getTileContent} />
                </div>
                {/* --- Legend --- */}
                <div className={styles.calendarLegend}>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.positiveDotBg}`}></span>Positive
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.neutralDotBg}`}></span>Neutral
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.negativeDotBg}`}></span>Negative
                    </div>
                </div>
            </div>

            {/* --- 2. Sentiment Analysis (Corrected Logic) --- */}
            <div className={styles.insightCard}>
                <h2 className={styles.sectionTitle}>Sentiment Analysis</h2>

                {/* Positive Bar */}
                <div className={styles.sentimentItem}>
                    <div className={styles.sentimentLabel}>
                        <span>Positive:</span>
                        <span>{sentiment.positive}%</span>
                    </div>
                    <div className={styles.progressBarTrack}>
                        <div
                            className={`${styles.progressBarFill} ${styles.positiveBar}`}
                            style={{ width: `${sentiment.positive}%` }}
                        ></div>
                    </div>
                </div>

                {/* Neutral Bar */}
                <div className={styles.sentimentItem}>
                    <div className={styles.sentimentLabel}>
                        <span>Neutral:</span>
                        <span>{sentiment.neutral}%</span>
                    </div>
                    <div className={styles.progressBarTrack}>
                        <div
                            className={`${styles.progressBarFill} ${styles.neutralBar}`}
                            style={{ width: `${sentiment.neutral}%` }}
                        ></div>
                    </div>
                </div>

                {/* Negative Bar */}
                <div className={styles.sentimentItem}>
                    <div className={styles.sentimentLabel}>
                        <span>Negative:</span>
                        <span>{sentiment.negative}%</span>
                    </div>
                    <div className={styles.progressBarTrack}>
                        <div
                            className={`${styles.progressBarFill} ${styles.negativeBar}`}
                            style={{ width: `${sentiment.negative}%` }}
                        ></div>
                    </div>
                </div>

                {/* Insight Message (Now displays the correct message) */}
                <p className={styles.insightMessage}>
                    ✨ {insightMessage}
                </p>
            </div>

            {/* --- 3. Word Cloud --- */}
            <div className={`${styles.insightCard} ${styles.wordCloudCard}`}>
                <h2 className={styles.sectionTitle}>Your Word Cloud</h2>
                <div className={styles.tagCloud}>
                    {topTags.length > 0 ? (
                        topTags.map(([tag]) => (
                            <span key={tag} className={styles.wordTag}>
                                {tag}
                            </span>
                        ))
                    ) : (
                        <p>You haven't used any tags yet!</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Insights;