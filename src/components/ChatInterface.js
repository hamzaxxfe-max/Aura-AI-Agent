import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, User, Bot, Copy, Check } from 'lucide-react';
import { chat } from '../services/aiService';
import VoiceButton from './VoiceButton';

function ChatInterface({ history = [], setHistory, showVoiceButton = false }) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setHistory(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chat(userMessage, history);
      setHistory(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setHistory(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleVoiceResult = (text) => {
    setInput(text);
    inputRef.current?.focus();
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Chat Messages */}
      <div className="glass flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto p-4 space-y-4 scrollbar-hide">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-royal-violet to-royal-violet-dark flex items-center justify-center shadow-glow mb-6">
                <Bot size={40} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Welcome to Aura</h3>
              <p className="text-gray-400 max-w-md">
                Your AI assistant with elite coding, voice-to-voice, and file analysis capabilities.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 max-w-lg">
                {[
                  'Write a Python script for data analysis',
                  'Explain quantum computing simply',
                  'Help me debug this React component',
                  'Generate a marketing email',
                ].map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(suggestion)}
                    className="p-3 glass-button text-left text-sm text-gray-300 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            history.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  message.role === 'user' 
                    ? 'bg-royal-violet' 
                    : 'bg-gradient-to-br from-royal-violet to-royal-violet-dark'
                }`}>
                  {message.role === 'user' ? (
                    <User size={20} className="text-white" />
                  ) : (
                    <Bot size={20} className="text-white" />
                  )}
                </div>
                <div className={`flex-1 max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-royal-violet text-white'
                      : 'bg-deep-charcoal/50 border border-white/10 text-gray-200'
                  }`}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                  <div className={`flex items-center gap-2 mt-2 ${message.role === 'user' ? 'justify-end' : ''}`}>
                    <button
                      onClick={() => handleCopy(message.content, index)}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      {copiedIndex === index ? (
                        <Check size={14} className="text-green-400" />
                      ) : (
                        <Copy size={14} className="text-gray-500" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-royal-violet to-royal-violet-dark flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="inline-block p-4 rounded-2xl bg-deep-charcoal/50 border border-white/10">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-royal-violet rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-royal-violet rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-royal-violet rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-3">
            {showVoiceButton && (
              <VoiceButton 
                onResult={handleVoiceResult}
                onError={(error) => console.error('Voice error:', error)}
              />
            )}
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full p-4 pr-12 bg-deep-charcoal/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-royal-violet resize-none"
                rows={1}
                style={{ minHeight: '52px', maxHeight: '200px' }}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-6 py-4 bg-royal-violet hover:bg-royal-violet-light disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl transition-all flex items-center justify-center"
            >
              <Send size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatInterface;
