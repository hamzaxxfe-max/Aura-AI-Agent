import React, { useState } from 'react';
import { Upload, FileText, X, Check, AlertCircle, Loader2 } from 'lucide-react';
import { analyzeFile } from '../services/aiService';

function FileAnalyst() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check file size (max 1GB)
      if (selectedFile.size > 1024 * 1024 * 1024) {
        setError('File size exceeds 1GB limit');
        return;
      }
      setFile(selectedFile);
      setError('');
      setAnalysis('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setError('');
    try {
      const prompt = customPrompt.trim() || 'Analyze this file and provide a comprehensive summary including key points, main themes, and any important insights.';
      const result = await analyzeFile(file, prompt);
      setAnalysis(result);
    } catch (err) {
      console.error('Error analyzing file:', err);
      setError('Failed to analyze file. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setAnalysis('');
    setError('');
    setCustomPrompt('');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Header */}
      <div className="glass p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-royal-violet/20 rounded-xl">
            <FileText size={28} className="text-royal-violet" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Mega-File Analyst</h2>
            <p className="text-gray-400 text-sm">Analyze files up to 1GB with Gemini's 1M context</p>
          </div>
        </div>

        {/* File Upload Area */}
        {!file ? (
          <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-royal-violet/50 transition-colors">
            <input
              type="file"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
              accept=".txt,.md,.json,.xml,.csv,.js,.py,.java,.cpp,.c,.h,.cs,.go,.rs,.ts,.tsx,.jsx,.html,.css,.sql,.sh,.bat,.ps1,.log,.yaml,.yml,.toml,.ini,.conf,.config,.env,.pdf,.doc,.docx,.xls,.xlsx"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-4"
            >
              <div className="p-4 bg-royal-violet/20 rounded-full">
                <Upload size={32} className="text-royal-violet" />
              </div>
              <div>
                <p className="text-lg font-medium text-white">Drop your file here or click to browse</p>
                <p className="text-sm text-gray-400 mt-1">Supports text files, code, PDFs, Office docs (up to 1GB)</p>
              </div>
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            {/* File Info */}
            <div className="flex items-center justify-between p-4 bg-deep-charcoal/50 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <FileText size={24} className="text-royal-violet" />
                <div>
                  <p className="font-medium text-white">{file.name}</p>
                  <p className="text-sm text-gray-400">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Custom Prompt */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Custom Analysis Prompt (optional)
              </label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., 'Extract all dates and summarize the timeline' or 'Find all code vulnerabilities'"
                className="w-full h-24 p-4 bg-deep-charcoal/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-royal-violet resize-none"
              />
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-royal-violet hover:bg-royal-violet-light disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl font-medium transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <FileText size={20} />
                  Analyze File
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="glass p-4 flex items-start gap-3 border-l-4 border-red-500">
          <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Analysis Result */}
      {analysis && (
        <div className="glass flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Check size={20} className="text-green-400" />
              <span className="font-medium">Analysis Complete</span>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(analysis)}
              className="flex items-center gap-2 px-4 py-2 glass-button text-sm"
            >
              Copy
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300 font-mono text-sm leading-relaxed">
                {analysis}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder */}
      {!file && !analysis && (
        <div className="glass flex-1 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <FileText size={64} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg">Upload a file to analyze</p>
            <p className="text-sm mt-2">Supports files up to 1GB in size</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default FileAnalyst;
