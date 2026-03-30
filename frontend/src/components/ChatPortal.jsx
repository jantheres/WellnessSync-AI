import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, X, Minus, MoreVertical } from 'lucide-react';
import axios from 'axios';

const MarkdownText = ({ text }) => {
    // Split by newlines and filter out empty strings to manage spacing
    const lines = text.split('\n');
    
    return lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} style={{ height: '0.6rem' }}></div>;

        // Detect bullet points
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ');
        const cleanLine = isBullet ? trimmed.replace(/^[-•*]\s*/, '') : trimmed;

        // Process bold text (**text**)
        const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
        const formatted = parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <b key={j} style={{ color: '#1e40af', fontWeight: '700' }}>{part.slice(2, -2)}</b>;
            }
            return part;
        });

        if (isBullet) {
            return (
                <div key={i} style={{ display: 'flex', gap: '10px', marginLeft: '4px', marginBottom: '8px', alignItems: 'flex-start' }}>
                    <span style={{ color: '#2563eb', fontWeight: 'bold', marginTop: '2px' }}>•</span>
                    <span style={{ flex: 1, lineHeight: '1.6' }}>{formatted}</span>
                </div>
            );
        }

        return (
            <div key={i} style={{ marginBottom: '10px', lineHeight: '1.6' }}>
                {formatted}
            </div>
        );
    });
};

const ChatPortal = ({ patientId }) => {
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Hi! 👋 How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(true);
    const scrollRef = useRef(null);

    const quickReplies = [
        "Explain my tasks 📋",
        "Anxiety help 🧘",
        "Sleep tips 🌙",
        "Safety check 🛡️"
    ];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const handleSend = async (text) => {
        const msgText = text || input.trim();
        if (!msgText || !patientId) return;

        setMessages(prev => [...prev, { role: 'user', text: msgText }]);
        setInput('');
        setLoading(true);

        try {
            const res = await axios.post('http://localhost:8000/patient/chat', {
                patient_id: patientId,
                message: msgText
            });
            setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', text: 'I am temporarily offline. Please follow your care plan.' }]);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                className="send-btn-float" 
                style={{ position: 'fixed', bottom: '24px', right: '24px', width: '60px', height: '60px' }}
            >
                <Bot size={30} />
            </button>
        );
    }

    return (
        <div className="chat-widget animate-fade-in">
            {/* Header */}
            <div className="chat-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                        <div className="chat-avatar-container">
                            <Bot color="white" size={30} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>
                                Wellness Ally
                            </h3>
                            <div className="chat-status">
                                <span style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 10px #4ade80' }}></span>
                                Always here to help
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', padding: '8px', borderRadius: '10px' }}>
                            <Minus size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Chat Body */}
            <div className="chat-body" ref={scrollRef}>
                {messages.map((m, i) => (
                    <div key={i} className={`message-pill ${m.role === 'user' ? 'message-user' : 'message-bot'}`}>
                        <MarkdownText text={m.text} />
                    </div>
                ))}
                {loading && (
                    <div className="message-pill message-bot" style={{ display: 'flex', gap: '8px', alignItems: 'center', opacity: 0.8 }}>
                        <Loader2 className="animate-spin" size={16} /> <span>Gathering insights...</span>
                    </div>
                )}
            </div>

            {/* Quick Replies */}
            <div className="quick-replies">
                {quickReplies.map((q, i) => (
                    <button key={i} className="quick-reply-pill" onClick={() => handleSend(q)}>
                        {q}
                    </button>
                ))}
            </div>

            {/* Footer */}
            <form className="chat-footer" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
                <input 
                    className="chat-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything about your care..."
                    disabled={loading}
                />
                <button type="submit" className="send-btn-float" disabled={loading || !input.trim()}>
                    <Send size={20} style={{ marginLeft: '2px' }} />
                </button>
            </form>
            
            <div style={{ textAlign: 'center', paddingBottom: '12px', fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '0.5px' }}>
                <span style={{ opacity: 0.6 }}>POWERED BY</span> <b style={{ color: '#64748b' }}>WELLNESSSYNC AI</b>
            </div>
        </div>
    );
};

export default ChatPortal;
