import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2, PlayCircle } from 'lucide-react';

export const VoiceRecorder = ({ onTranscription }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = async () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
        await handleUpload(audioBlob);
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone permission blocked. Please enable it in browser settings.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
    }
  };

  const handleUpload = async (blob) => {
    setIsProcessing(true);
    const formData = new FormData();
    formData.append('file', blob, 'recording.wav');

    try {
      const response = await fetch('http://localhost:8000/transcribe', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.text) {
        onTranscription(data.text);
      }
    } catch (err) {
      console.error("Transcription failed:", err);
      alert("Failed to transcribe audio. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="voice-recorder-container" style={{ marginTop: '1rem' }}>
      {!isRecording ? (
        <button
          onClick={startRecording}
          disabled={isProcessing}
          className="btn-primary"
          style={{ width: '100%', background: 'rgba(34, 211, 238, 0.1)', border: '1px dashed var(--accent-cyan)', color: 'var(--accent-cyan)' }}
        >
          {isProcessing ? <Loader2 className="animate-spin" /> : <Mic size={20} />}
          {isProcessing ? 'Transcribing...' : 'Record Voice Note'}
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="btn-primary"
          style={{ width: '100%', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444' }}
        >
          <Square size={20} />
          Stop & Transcribe
        </button>
      )}
    </div>
  );
};
