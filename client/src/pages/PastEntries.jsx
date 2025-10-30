// src/pages/PastEntries.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

import styles from './PastEntries.module.css'; // <-- CSS Module import

// --- EMOJI MAPPING ---
// Extracted from AddEntry.jsx for use here
const moodToEmoji = {
    'Ecstatic': '🤩', 'Joyful': '😁', 'Happy': '😊', 'Content': '🙂',
    'Good': '👍', 'Calm': '😌', 'Okay': '😐', 'Meh': '😒',
    'Worried': '😟', 'Sad': '😥', 'Frustrated': '😤', 'Angry': '😡',
    'Furious': '🤬', 'Anxious': '😬', 'Tired': '😩', 'Awful': '🤮'
};

// Filter options for the new time-based filter
const filterOptions = [
    { label: 'All Time', value: 'All' },
    { label: 'Last 7 Days', value: 'Week' },
    { label: 'Last 30 Days', value: 'Month' },
    { label: 'Last 365 Days', value: 'Year' },
];

function PastEntries() {
  const [entries, setEntries] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All'); // Set initial time filter

  // useEffect runs once when the page loads
  useEffect(() => {
    const getEntries = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/entries');
        setEntries(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load entries. Are you logged in?');
      } finally {
        setLoading(false);
      }
    };

    getEntries();
  }, []); 

  // Helper function to get a date "X" days ago
  const getDaysAgo = (days) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
  };

  // --- FILTER LOGIC (Time-based filtering) ---
  const filteredEntries = entries.filter(entry => {
    const entryDate = new Date(entry.date);
    let comparisonDate;

    switch (filter) {
        case 'Week':
            comparisonDate = getDaysAgo(7);
            return entryDate >= comparisonDate;
        case 'Month':
            comparisonDate = getDaysAgo(30);
            return entryDate >= comparisonDate;
        case 'Year':
            comparisonDate = getDaysAgo(365);
            return entryDate >= comparisonDate;
        case 'All':
        default:
            return true;
    }
  });

  if (loading) {
    return <h2>Loading your entries...</h2>;
  }
  
  if (error) {
    return <h2 className="error-message">{error}</h2>;
  }


  return (
    <div className={styles.pageWrapper}>
      <h1 className={styles.pageHeading}>Past Entries</h1>
      <p className={styles.pageSubHeading}>Take a look at the mix of all emotions you felt...</p>
      
      {/* --- Filter Dropdown (Now uses time periods) --- */}
      <div className={styles.filterContainer}>
          <label htmlFor="mood-filter">Filter</label>
          <select id="mood-filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
              {filterOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
              ))}
          </select>
      </div>
      {/* --- End Filter Dropdown --- */}

      {entries.length === 0 ? (
        <p>You haven't saved any moods yet. Go add one!</p>
      ) : (
        <div className={styles.entriesList}>
          {/* Loop over the filtered entries */}
          {filteredEntries.map(entry => (
            <div key={entry._id} className={styles.entryCard}>
              
              {/* Date */}
              <p className={styles.entryDate}>{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
              
              {/* Description and View All link */}
              <p>
                  {entry.description}
                  <a href="#!" className={styles.viewAll}> View All</a>
              </p>

              {/* Tags */}
              <div className={styles.tagsContainer}>
                  {entry.tags.map((tag, index) => (
                      tag && <span key={index} className={styles.tag}>{tag}</span>
                  ))}
              </div>

              {/* Mood Emoji (Right side) - Now uses the emoji map */}
              <div className={styles.moodEmojiPlaceholder}>
                  <span>{moodToEmoji[entry.mood] || '❓'}</span> 
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PastEntries;