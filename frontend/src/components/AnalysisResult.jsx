import React from 'react';
import { AlertCircle, CheckCircle2, TrendingUp, Lightbulb } from 'lucide-react';

export const AnalysisResult = ({ data }) => {
  if (!data) return null;

  const isHighRisk = data.risk_level === 'High';

  return (
    <div className="analysis-panel animate-fade" style={{ marginTop: '2rem' }}>
      <div className="glass-card" style={{ borderLeft: isHighRisk ? '4px solid #ef4444' : '4px solid var(--accent-cyan)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={24} className="accent-cyan" />
            AI Emotional Insight
          </h2>
          <span className={`risk-badge ${data.risk_level.toLowerCase()}`} style={{
            background: isHighRisk ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 211, 238, 0.2)',
            color: isHighRisk ? '#ef4444' : 'var(--accent-cyan)',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            Risk: {data.risk_level}
          </span>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Primary Emotion</p>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
            {data.emotion} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>({data.intensity} Intensity)</span>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Key Triggers</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {data.triggers.map((trigger, i) => (
              <span key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '8px', fontSize: '0.85rem' }}>
                {trigger}
              </span>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
          <p style={{ fontStyle: 'italic', color: '#cbd5e1' }}>"{data.summary}"</p>
        </div>

        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lightbulb size={18} className="accent-cyan" />
            Practical Suggestions
          </h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {data.suggestions.map((suggestion, i) => (
              <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                <CheckCircle2 size={16} color="var(--accent-cyan)" style={{ marginTop: '2px' }} />
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
