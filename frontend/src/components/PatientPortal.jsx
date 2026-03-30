import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Star, Bell, ShieldAlert, Search, RefreshCw, MessageCircle } from 'lucide-react';
import axios from 'axios';
import ChatPortal from './ChatPortal';

const PatientPortal = () => {
    const [patientId, setPatientId] = useState('');
    const [guidance, setGuidance] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchGuidance = async () => {
        if (!patientId.trim()) return;
        setLoading(true);
        setError('');
        try {
            const res = await axios.get(`http://localhost:8000/patient/guidance/${patientId}`);
            setGuidance(res.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'Patient ID not found. Please contact your doctor.');
            setGuidance(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade">
            <header style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Your Daily Recovery Companion</h1>
                <p style={{ color: 'var(--text-muted)' }}>Powered by AI Clinical Guidance</p>
            </header>

            <div className="card" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
                <label>Enter Patient Access ID</label>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <input 
                        value={patientId} 
                        onChange={(e) => setPatientId(e.target.value)} 
                        placeholder="e.g. PAT-9921" 
                        onKeyDown={(e) => e.key === 'Enter' && fetchGuidance()}
                    />
                    <button onClick={fetchGuidance} className="btn btn-primary" disabled={loading}>
                        {loading ? <RefreshCw className="animate-spin" /> : <Search size={20}/>}
                    </button>
                </div>
            </div>

            {error && (
                <div className="card" style={{ border: '1px solid #fee2e2', background: '#fef2f2', color: '#991b1b', textAlign: 'center' }}>
                    {error}
                </div>
            )}

            {guidance && (
                <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) 1fr', gap: '2rem' }}>
                    <div className="card" style={{ borderTop: '4px solid var(--primary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <Star color="var(--primary)" fill="var(--primary)" size={24}/>
                            <h2 style={{ fontSize: '1.5rem' }}>Today's Focus</h2>
                        </div>
                        <p style={{ fontSize: '1.25rem', lineHeight: '1.6', color: '#334155', fontStyle: 'italic', marginBottom: '2rem' }}>
                            "{guidance.daily_message}"
                        </p>
                        
                        <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--border)' }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle2 size={20} color="var(--success)"/> Scheduled Recovery Tasks
                            </h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {guidance.tasks.map((t, i) => (
                                    <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="card" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', border: 'none' }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e40af' }}>
                                <Bell size={18} color="#1e40af"/> Reminders
                            </h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {guidance.reminders.map((r, i) => (
                                    <li key={i} style={{ fontSize: '0.875rem', color: '#3b82f6', fontWeight: 500, marginBottom: '0.5rem' }}>
                                        • {r}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="card" style={{ border: '2px solid #fee2e2', background: '#fff1f2' }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#991b1b' }}>
                                <ShieldAlert size={18} color="#991b1b"/> Clinical Alert
                            </h3>
                            <p style={{ fontSize: '0.9rem', color: '#991b1b' }}>{guidance.risk_alert}</p>
                        </div>

                        <div style={{ textAlign: 'center', padding: '1rem' }}>
                            <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>MOTIVATION</p>
                            <p style={{ color: 'var(--text-muted)' }}>"{guidance.motivation}"</p>
                        </div>
                    </div>
                    
                    {/* Floating Tidio-Style Chat */}
                    <ChatPortal patientId={patientId} />
                </div>
            )}
        </div>
    );
};

export default PatientPortal;
