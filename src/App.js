import React, { useState, useEffect } from 'react';
import VoiceButton from './components/VoiceButton';
import EliteCoder from './components/EliteCoder';
import FileAnalyst from './components/FileAnalyst';
import ChatInterface from './components/ChatInterface';
import { Mic, Code, FileText, MessageSquare, X } from 'lucide-react';

function App() {
  const [activeMode, setActiveMode] = useState('chat');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    // Check URL params for mode
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode && ['voice', 'code', 'files'].includes(mode)) {
      setActiveMode(mode === 'voice' ? 'chat' : mode);
    }
    
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then((registration) => {
          console.log('SW registered: ', registration);
        }).catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
      });
    }
  }, []);

  const modes = [
    { id: 'chat', name: 'Chat', icon: MessageSquare },
    { id: 'voice', name: 'Voice', icon: Mic },
    { id: 'code', name: 'Coder', icon: Code },
    { id: 'files', name: 'Files', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-violet/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-royal-violet/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Main container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 flex justify-between items-center backdrop-blur-md bg-deep-charcoal/50 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-royal-violet to-royal-violet-dark flex items-center justify-center shadow-glow">
              <span className="text-xl font-bold">A</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-royal-violet-light bg-clip-text text-transparent">
              Aura
            </h1>
          </div>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 glass-button"
          >
            {isMenuOpen ? <X size={24} /> : <MessageSquare size={24} />}
          </button>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex gap-2">
            {modes.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeMode === mode.id
                      ? 'bg-royal-violet/20 border-2 border-royal-violet text-white'
                      : 'glass-button text-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{mode.name}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden p-4 backdrop-blur-md bg-deep-charcoal/90 border-b border-white/10">
            <div className="grid grid-cols-2 gap-2">
              {modes.map((mode) => {
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setActiveMode(mode.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 ${
                      activeMode === mode.id
                        ? 'bg-royal-violet/20 border-2 border-royal-violet text-white'
                        : 'glass-button text-gray-300'
                    }`}
                  >
                    <Icon size={24} />
                    <span className="font-medium">{mode.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main content area */}
        <main className="flex-1 p-4 lg:p-8 overflow-hidden">
          <div className="max-w-6xl mx-auto h-full">
            {activeMode === 'chat' && (
              <ChatInterface 
                history={chatHistory} 
                setHistory={setChatHistory}
                showVoiceButton={true}
              />
            )}
            {activeMode === 'voice' && (
              <div className="h-full flex flex-col items-center justify-center">
                <VoiceButton onResult={(text) => {
                  setChatHistory(prev => [...prev, { role: 'user', content: text }]);
                  setActiveMode('chat');
                }} />
                <p className="mt-8 text-gray-400 text-center text-lg">
                  Tap the Aura Pulse to speak
                </p>
              </div>
            )}
            {activeMode === 'code' && <EliteCoder />}
            {activeMode === 'files' && <FileAnalyst />}
          </div>
        </main>

        {/* Footer */}
        <footer className="p-4 text-center text-gray-500 text-sm border-t border-white/10 backdrop-blur-md bg-deep-charcoal/50">
          <p>Aura AI Agent • Elite Coder • Auto-Humanizer • Voice-to-Voice • Mega-File Analyst</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
