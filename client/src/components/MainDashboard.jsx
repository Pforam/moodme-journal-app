import React from 'react';
import styles from './MainDashboard.module.css';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const moodScores = {
    'Ecstatic': 5, 'Joyful': 5, 'Happy': 4, 'Content': 4, 'Good': 4,
    'Calm': 3, 'Okay': 3, 'Meh': 2, 'Worried': 2, 'Sad': 2,
    'Frustrated': 1, 'Angry': 1, 'Furious': 1, 'Anxious': 1, 'Tired': 1, 'Awful': 1
};
const positiveMoods = ['Ecstatic', 'Joyful', 'Happy', 'Content', 'Good', 'Calm'];


// A helper function to "normalize" a date
// This sets the time to 00:00:00, so we can compare "days" easily
const normalizeDate = (dateStr) => {
    const date = new Date(dateStr);
    date.setHours(0, 0, 0, 0);
    return date;
};

const calculateDayStreak = (entries) => {
    // If there are no entries, the streak is 0.
    if (entries.length === 0) return 0;

    // 1. Get today's date, normalized.
    const today = normalizeDate(new Date());

    // 2. Sort all entries from newest to oldest
    const sortedEntries = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));

    let streak = 0;
    let lastStreakDate = null; // This will track the last date we counted

    // 3. Check the *newest* entry
    const firstEntryDate = normalizeDate(sortedEntries[0].date);

    // Is the newest entry from today?
    if (firstEntryDate.getTime() === today.getTime()) {
        streak = 1;
        lastStreakDate = firstEntryDate;
    } else {
        // Not from today. Was it from yesterday?
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1); // Sets it to yesterday at 00:00

        if (firstEntryDate.getTime() === yesterday.getTime()) {
            streak = 1;
            lastStreakDate = firstEntryDate;
        } else {
            // Newest entry is too old. The streak is 0.
            return 0;
        }
    }

    // 4. Loop through the rest of the entries (starting from the 2nd one)
    for (let i = 1; i < sortedEntries.length; i++) {
        const currentEntryDate = normalizeDate(sortedEntries[i].date);

        // Calculate the "expected" date (one day before the last one we counted)
        const expectedDate = new Date(lastStreakDate);
        expectedDate.setDate(lastStreakDate.getDate() - 1);

        if (currentEntryDate.getTime() === expectedDate.getTime()) {
            // Match! The streak continues.
            streak++;
            lastStreakDate = currentEntryDate; // This is our new "last counted" date
        } else if (currentEntryDate.getTime() === lastStreakDate.getTime()) {
            // This is just another entry from the same day.
            // We don't increment the streak, but we don't break it either.
            continue;
        } else {
            // The dates don't line up. The streak is broken.
            break;
        }
    }

    return streak;
};


// --- COMPONENT ---

function MainDashboard(props) {
    const { entries } = props;
    const { user } = useAuth();

    // --- Run ALL Calculations ---
    const averageMood = (entries.reduce((acc, e) => acc + (moodScores[e.mood] || 0), 0) / entries.length).toFixed(1);
    const positivePercentage = Math.round((entries.filter(e => positiveMoods.includes(e.mood)).length / entries.length) * 100);

    // Call our new function!
    const dayStreak = calculateDayStreak(entries);
    const getChartData = () => {
        // 1. Get the mood scores for the last 7 days
        const last7DaysScores = [];
        const labels = [];

        for (let i = 6; i >= 0; i--) {
            // Get the date for "i" days ago
            const date = new Date();
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0); // Normalize date

            // Get the label (e.g., "Mon", "Tue")
            labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));

            // 2. Find entries for that specific day
            const entriesForDay = entries.filter(entry => {
                const entryDate = new Date(entry.date);
                entryDate.setHours(0, 0, 0, 0);
                return entryDate.getTime() === date.getTime();
            });

            // 3. Calculate average score for that day
            if (entriesForDay.length > 0) {
                const totalScore = entriesForDay.reduce((acc, e) => acc + (moodScores[e.mood] || 0), 0);
                last7DaysScores.push((totalScore / entriesForDay.length).toFixed(1));
            } else {
                // If no entry, push 0
                last7DaysScores.push(0);
            }
        }

        return {
            labels,
            datasets: [
                {
                    label: 'Average Mood',
                    data: last7DaysScores,
                    backgroundColor: 'rgba(236, 72, 153, 0.6)', 
                    borderColor: 'rgba(236, 72, 153, 1)',
                    borderWidth: 1,
                },
            ],
        };
    };

    const chartData = getChartData();
    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: false, // Hides the "Average Mood" label on top
            },
            title: {
                display: false, // Hides the title
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 5, // Moods are 1-5
            },
        },
    };
    return (
        // --- APPLY CONTAINER CLASS ---
        <div className={styles.dashboardContainer}>
            {/* --- APPLY HEADING CLASSES --- */}
            <h1 className={styles.welcomeHeading}>Welcome back, {user?.displayName || 'User'}!</h1>
            <p className={styles.subHeading}>Here's how you've been feeling lately.</p>

            {/* --- APPLY GRID LAYOUT --- */}
            <div className={styles.layoutGrid}>

                {/* Today's Mood Card (Grid Area: today) */}
                <div className={`${styles.statBox} ${styles.todayCard}`}>
                    <h2>Today's Mood</h2>
                    <h3>{entries[0]?.mood || '-'}</h3>
                    <Link to="/add-entry">
                        <button>Add Entry</button>
                    </Link>
                </div>

                {/* Day Streak Card (Grid Area: streak) */}
                <div className={`${styles.statBox} ${styles.streakCard}`}>
                    <h2>Day Streak</h2>
                    <div className={styles.streakValue}>
                        {dayStreak} <span>🔥</span>
                    </div>
                    <p>Keep it up!</p>
                </div>

                {/* Positive Days Card (Grid Area: positive) */}
                <div className={`${styles.statBox} ${styles.positiveCard}`}>
                    <h2>Positive Days</h2>
                    <h3>{positivePercentage}%</h3>
                </div>s

                {/* Average Mood Card (Grid Area: average) */}
                <div className={`${styles.statBox} ${styles.averageCard}`}>
                    <h2>Average Mood</h2>
                    <h3>{averageMood} / 5</h3>
                </div>

                {/* Chart Container (Grid Area: chart) */}
                <div className={styles.chartContainer}>
                    <h2>Mood Trends (Last 7 days)</h2>
                    <Bar options={chartOptions} data={chartData} />
                </div>

            </div> {/* End of layoutGrid */}
        </div> // End of dashboardContainer
    );
}

export default MainDashboard;