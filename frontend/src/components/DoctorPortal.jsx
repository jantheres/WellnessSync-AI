import React, { useState } from 'react';
import { Plus, X, Save, User, Activity, AlertTriangle, ListChecks } from 'lucide-react';
import axios from 'axios';

const DoctorPortal = () => {
    const [patientData, setPatientData] = useState({
        patient_id: '',
        conditions: [],
        instructions: '',
        restrictions: [],
        care_plan: []
    });

    const [tempInput, setTempInput] = useState({ condition: '', restriction: '', task: '' });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState({ text: '', type: '' });

    const addTag = (field, value) => {
        if (!value.trim()) return;
        setPatientData(prev => ({
            ...prev,
            [field]: [...prev[field], value.trim()]
        }));
        setTempInput(prev => ({ ...prev, [field === 'conditions' ? 'condition' : field === 'restrictions' ? 'restriction' : 'task']: '' }));
    };

    const removeTag = (field, index) => {
        setPatientData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg({ text: '', type: '' });
        try {
            await axios.post('http://localhost:8000/doctor/update-patient', patientData);
            setMsg({ text: 'Patient profile and AI guidance updated successfully.', type: 'success' });
        } catch (err) {
            setMsg({ text: 'Error updating profile. Please try again.', type: 'danger' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <User color="var(--primary)" /> Doctor Administration Portal
            </h2>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Patient ID (Unique Identifier)</label>
                        <input 
                            value={patientData.patient_id} 
                            onChange={(e) => setPatientData({...patientData, patient_id: e.target.value})} 
                            placeholder="e.g. PAT-9921" 
                            required 
                        />
                    </div>

                    <div className="form-group">
                        <label>Clinical Conditions (Press Enter to Add)</label>
                        <div className="tag-list">
                            {patientData.conditions.map((c, i) => (
                                <span key={i} className="tag">{c} <button type="button" onClick={() => removeTag('conditions', i)}><X size={14}/></button></span>
                            ))}
                        </div>
                        <input 
                            value={tempInput.condition}
                            onChange={(e) => setTempInput({...tempInput, condition: e.target.value})}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('conditions', tempInput.condition))}
                            placeholder="e.g. Severe Depression, PTSD" 
                        />
                    </div>

                    <div className="form-group">
                        <label>Special Instructions</label>
                        <textarea 
                            rows={4} 
                            value={patientData.instructions}
                            onChange={(e) => setPatientData({...patientData, instructions: e.target.value})}
                            placeholder="Clinical notes, observation, and overall goal..."
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label>Restrictions / No-No's</label>
                            <div className="tag-list">
                                {patientData.restrictions.map((r, i) => (
                                    <span key={i} className="tag">{r} <button type="button" onClick={() => removeTag('restrictions', i)}><X size={14}/></button></span>
                                ))}
                            </div>
                            <input 
                                value={tempInput.restriction}
                                onChange={(e) => setTempInput({...tempInput, restriction: e.target.value})}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('restrictions', tempInput.restriction))}
                                placeholder="e.g. No caffeine, No phone" 
                            />
                        </div>

                        <div className="form-group">
                            <label>Care Plan Items</label>
                            <div className="tag-list">
                                {patientData.care_plan.map((t, i) => (
                                    <span key={i} className="tag">{t} <button type="button" onClick={() => removeTag('care_plan', i)}><X size={14}/></button></span>
                                ))}
                            </div>
                            <input 
                                value={tempInput.task}
                                onChange={(e) => setTempInput({...tempInput, task: e.target.value})}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('care_plan', tempInput.task))}
                                placeholder="e.g. Morning breathing, 2L water" 
                            />
                        </div>
                    </div>

                    {msg.text && (
                        <div style={{ padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', background: msg.type === 'success' ? '#ecfdf5' : '#fef2f2', color: msg.type === 'success' ? '#065f46' : '#991b1b', border: `1px solid ${msg.type === 'success' ? '#10b981' : '#ef4444'}` }}>
                            {msg.text}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '54px' }} disabled={loading}>
                        {loading ? 'Processing Guidance...' : <><Save size={20}/> Update Patient Master File</>}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DoctorPortal;
