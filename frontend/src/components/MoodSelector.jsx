import React from 'react';

const moods = [
  { label: 'Stress', icon: '😫' },
  { label: 'Anxiety', icon: '😰' },
  { label: 'Anger', icon: '😡' },
  { label: 'Sadness', icon: '😢' },
  { label: 'Calm', icon: '🧘' },
  { label: 'Happy', icon: '😊' },
];

export const MoodSelector = ({ selectedMood, onMoodSelect }) => {
  return (
    <div className="mood-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
      {moods.map((mood) => (
        <button
          key={mood.label}
          onClick={() => onMoodSelect(mood.label)}
          className={`glass-card mood-btn ${selectedMood === mood.label ? 'active' : ''}`}
          style={{
            border: selectedMood === mood.label ? '2px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
            padding: '1rem',
            textAlign: 'center',
            cursor: 'pointer',
            background: selectedMood === mood.label ? 'rgba(34, 211, 238, 0.1)' : 'var(--glass-bg)',
            fontSize: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>{mood.icon}</span>
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{mood.label}</span>
        </button>
      ))}
    </div>
  );
};
