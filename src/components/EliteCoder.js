import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, Play, Code2, Sparkles } from 'lucide-react';
import { generateCode } from '../services/aiService';

function EliteCoder() {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const languages = [
    { id: 'javascript', label: 'JavaScript' },
    { id: 'python', label: 'Python' },
    { id: 'java', label: 'Java' },
    { id: 'cpp', label: 'C++' },
    { id: 'csharp', label: 'C#' },
    { id: 'go', label: 'Go' },
    { id: 'rust', label: 'Rust' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'html', label: 'HTML' },
    { id: 'css', label: 'CSS' },
    { id: 'sql', label: 'SQL' },
    { id: 'bash', label: 'Bash' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const code = await generateCode(prompt, language);
      setGeneratedCode(code);
    } catch (error) {
      console.error('Error generating code:', error);
      setGeneratedCode('// Error generating code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Header */}
      <div className="glass p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-royal-violet/20 rounded-xl">
            <Code2 size={28} className="text-royal-violet" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Elite Coder</h2>
            <p className="text-gray-400 text-sm">Professional code generation with Gemini AI</p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                language === lang.id
                  ? 'bg-royal-violet text-white'
                  : 'glass-button text-gray-300'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Prompt Input */}
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the code you want to generate... (e.g., 'Create a REST API with authentication')"
            className="w-full h-32 p-4 bg-deep-charcoal/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-royal-violet resize-none"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="absolute bottom-4 right-4 flex items-center gap-2 px-6 py-2 bg-royal-violet hover:bg-royal-violet-light disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-all"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Code
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Output */}
      {generatedCode && (
        <div className="glass flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Code2 size={20} className="text-royal-violet" />
              <span className="font-medium">{language}</span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 glass-button text-sm"
            >
              {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <SyntaxHighlighter
              language={language}
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                padding: '1rem',
                background: 'transparent',
                fontSize: '14px',
              }}
              showLineNumbers
              wrapLines
            >
              {generatedCode}
            </SyntaxHighlighter>
          </div>
        </div>
      )}

      {/* Placeholder when no code */}
      {!generatedCode && (
        <div className="glass flex-1 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <Code2 size={64} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg">Your generated code will appear here</p>
            <p className="text-sm mt-2">Enter a prompt above to get started</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default EliteCoder;
