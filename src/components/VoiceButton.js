import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

function VoiceButton({ onResult, onError }) {
  const [isListening, setIsListening] = useState(false = false);
  const [isSpeaking, setIsSpeaking] = useState(false = false);
  const [transcript, setTranscript] = useState('');
  const [detectedLanguage, setDetectedLanguage] = useState('en');
  const recognitionRef = useRef(null = null);
  const synthesisRef = useRef(null = null);

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setTranscript(finalTranscript);
          // Auto-detect language from results
          if (event.results[0] && event.results[0][0]) {
            const lang = event.results[0][0].lang || 'en-US';
            setDetectedLanguage(lang.split('-')[0]);
          }
        } else {
          setTranscript(interimTranscript);
        }
      };

      recognitionRef.current.onend = () => {
        if (transcript && onResult) {
          onResult(transcript);
        }
        setIsListening(false);
        setTranscript('');
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (onError) {
          onError(event.error);
        }
      };
    }

    // Initialize Speech Synthesis
    synthesisRef.current = window.speechSynthesis;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    };
  }, [transcript, onResult, onError]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Safari.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const speak = (text, lang = 'en-US') => {
    if (!synthesisRef.current) {
      alert('Speech synthesis is not supported in your browser.');
      return;
    }

    synthesisRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthesisRef.current.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Aura Pulse Button */}
      <button
        onClick={toggleListening}
        className={`
          relative w-32 h-32 rounded-full flex items-center justify-center
          transition-all duration-300 transform active:scale-95
          ${isListening 
            ? 'bg-royal-violet shadow-glow animate-pulse-fast' 
            : 'bg-gradient-to-br from-royal-violet to-royal-violet-dark shadow-glow hover:scale-105'
          }
        `}
      >
        {/* Pulsing rings */}
        {isListening && (
          <>
            <div className="absolute inset-0 rounded-full bg-royal-violet/30 animate-ping" />
            <div className="absolute inset-4 rounded-full bg-royal-violet/20 animate-ping" style={{ animationDelay: '0.2s' }} />
          </>
        )}
        
        {/* Icon */}
        {isListening ? (
          <MicOff size={48} className="text-white relative z-10" />
        ) : (
          <Mic size={48} className="text-white relative z-10" />
        )}
      </button>

      {/* Transcript Display */}
      {transcript && (
        <div className="glass p-4 max-w-md w-full text-center">
          <p className="text-lg text-white">{transcript}</p>
          {detectedLanguage && (
            <p className="text-sm text-royal-violet-light mt-2">
              Detected: {detectedLanguage.toUpperCase()}
            </p>
          )}
        </div>
      )}

      {/* Status */}
      <p className="text-sm text-gray-400">
        {isListening ? 'Listening...' : 'Tap to speak'}
      </p>
    </div>
  );
}

export default VoiceButton;
