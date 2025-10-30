import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './AddEntry.module.css';

function AddEntry() {
    const [formData, setFormData] = useState({
        mood: 'Happy',
        description: '',
        tags: [] // Initialize as an empty array
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user } = useAuth(); // Get user for heading

    const { mood, description, tags } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    // --- NEW FUNCTION for mood emoji buttons ---
    const handleMoodClick = (selectedMood) => {
        setFormData({ ...formData, mood: selectedMood });
    };

    // --- NEW FUNCTION for tag buttons ---
    const handleTagClick = (tag) => {
        // Check if the tag is already in the array
        if (tags.includes(tag)) {
            // If it is, remove it
            setFormData({ ...formData, tags: tags.filter(t => t !== tag) });
        } else {
            // If it's not, add it
            setFormData({ ...formData, tags: [...tags, tag] });
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            
            await axios.post('http://localhost:5000/api/entries', {
                mood,
                description,
                tags
            });

            navigate('/past-entries');

        } catch (err) {
            console.error(err.response.data);
            setError(err.response.data.msg || 'Failed to save entry');
        }
    };

    const moods = [
        { name: 'Ecstatic', emoji: '🤩' }, { name: 'Joyful', emoji: '😁' },
        { name: 'Happy', emoji: '😊' }, { name: 'Content', emoji: '🙂' },
        { name: 'Good', emoji: '👍' }, { name: 'Calm', emoji: '😌' },
        { name: 'Okay', emoji: '😐' }, { name: 'Meh', emoji: '😒' },
        { name: 'Worried', emoji: '😟' }, { name: 'Sad', emoji: '😥' },
        { name: 'Frustrated', emoji: '😤' }, { name: 'Angry', emoji: '😡' },
        { name: 'Furious', emoji: '🤬' }, { name: 'Anxious', emoji: '😬' },
        { name: 'Tired', emoji: '😩' }, { name: 'Awful', emoji: '🤮' }
    ];

    const activityTags = [
        'Work', 'Family', 'Friends', 'Exercise', 'Study', 'Health',
        'Travel', 'Hobbies', 'Social', 'Creative', 'Relaxation'
    ];
    return (
        <div>
            {/* Header text that spans the whole page */}
            <h1 className={styles.pageHeading}>How are you feeling today?</h1>
            <p className={styles.pageSubHeading}>Take a moment to reflect on your mood and thoughts</p>

            <form onSubmit={onSubmit}>
                {/* --- MOOD SELECTION GRID --- */}
                <h2 className={styles.sectionTitle}>Select Your Mood</h2>
                <div className={styles.sectionContainer}>
                    <div className={styles.moodGrid}>
                        {moods.map(m => (
                            <button
                                type="button"
                                key={m.name}
                                className={`${styles.moodCard} ${mood === m.name ? styles.selected : ''}`}
                                onClick={() => handleMoodClick(m.name)}
                            >
                                <span className={styles.moodEmoji}>{m.emoji}</span>
                                <span className={styles.moodText}>{m.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- DESCRIPTION TEXTAREA --- */}
                <h2 className={styles.sectionTitle}>Journal your mood</h2> {/* Modified heading */}
                <div className={`${styles.sectionContainer} ${styles.descriptionSection}`}>
                    <textarea
                        name="description"
                        placeholder="What's on your mind today? Describe your feelings, experiences, or anything you'd like to remember..."
                        value={description}
                        onChange={onChange}
                        className={styles.descriptionTextarea} /* <-- ADD THIS CLASS */
                    ></textarea>
                </div>

                {/* --- TAG BUTTONS --- */}
                <h2 className={styles.sectionTitle}>Activities & Tags</h2>
                <div className={`${styles.sectionContainer} ${styles.tagsSection}`}>
                    <p>Select what influenced your mood today</p>
                    <div className={styles.tagGrid}>
                        {activityTags.map(tag => (
                            <button
                                type="button"
                                key={tag}
                                className={`${styles.tagButton} ${tags.includes(tag) ? styles.selected : 'btn-secondary'}`}
                                onClick={() => handleTagClick(tag)}
                            >
                                {tag}
                            </button>
                        ))}
                        <button type="button" className={`${styles.tagButton} btn-secondary`} disabled>
                            + Add Tags
                        </button>
                    </div>
                </div>

                {/* --- SAVE BUTTON --- */}
                <div className={styles.saveButtonContainer}>
                    <button type="submit" className={`${styles.saveButton} btn-primary`}>
                        Save Your Mood
                    </button>
                </div>

            </form>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
}

export default AddEntry;