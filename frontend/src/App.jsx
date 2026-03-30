import React, { useState } from 'react';
import { Stethoscope, UserCircle2, BrainCircuit } from 'lucide-react';
import DoctorPortal from './components/DoctorPortal';
import PatientPortal from './components/PatientPortal';

function App() {
  const [currentView, setCurrentView] = useState('patient'); // 'patient' or 'doctor'

  return (
    <div className="container" style={{ minHeight: '100vh', padding: '2rem 1rem' }}>
      
      {/* App Header */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }} className="animate-fade">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BrainCircuit size={32} color="var(--primary)" />
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a' }}>Wellness<span style={{ color: 'var(--primary)' }}>Sync</span> AI</h1>
        </div>

        <div className="nav-tabs" style={{ marginBottom: 0 }}>
          <div 
            className={`nav-tab ${currentView === 'patient' ? 'active' : ''}`} 
            onClick={() => setCurrentView('patient')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <UserCircle2 size={18} /> Patient View
          </div>
          <div 
            className={`nav-tab ${currentView === 'doctor' ? 'active' : ''}`} 
            onClick={() => setCurrentView('doctor')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Stethoscope size={18} /> Doctor View
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main>
        {currentView === 'doctor' ? (
          <DoctorPortal />
        ) : (
          <PatientPortal />
        )}
      </main>

      {/* Footer */}
      <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
        <p style={{ fontSize: '0.875rem' }}>© 2026 WellnessSync AI. Healthcare-Grade Clinical Guidance. Not a medical diagnostic tool.</p>
      </footer>
    </div>
  );
}

export default App;
