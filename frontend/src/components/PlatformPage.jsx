import React, { useState } from 'react';
import { Github, Brain, Loader2, CheckCircle2, AlertCircle, ChevronRight, FileCode, Package, Activity } from 'lucide-react';

function PlatformPage() {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!repoUrl.trim()) {
      setError('Please enter a valid GitHub repository URL');
      return;
    }

    // Validate GitHub URL
    const githubRegex = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+/;
    if (!githubRegex.test(repoUrl)) {
      setError('Please enter a valid GitHub repository URL (e.g., https://github.com/username/repo)');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ repo_url: repoUrl })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to analyze repository');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'An error occurred while analyzing the repository. Make sure your backend is running on http://localhost:8000');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleAnalyze();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <div className="inline-block mb-4 px-5 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-600 font-bold text-sm tracking-wide">ANALYSIS PLATFORM</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Analyze Your Repository
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Enter a public GitHub repository URL to get comprehensive architecture insights
          </p>
        </div>
        
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-200 overflow-hidden fade-in" style={{animationDelay: '0.1s'}}>
          {/* Input Section */}
          <div className="p-8 md:p-10 bg-gradient-to-br from-white to-gray-50">
            <label className="block text-gray-800 font-bold mb-4 text-lg flex items-center space-x-2">
              <Github className="w-6 h-6 text-blue-600" />
              <span>GitHub Repository URL</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="https://github.com/username/repository"
                className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all text-lg placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                disabled={loading}
              />
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center space-x-2 min-w-[160px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Brain className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>Analyze</span>
                  </>
                )}
              </button>
            </div>

            {/* Example URLs */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-gray-500">Try example:</span>
              <button
                onClick={() => setRepoUrl('https://github.com/facebook/react')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium underline"
                disabled={loading}
              >
                React
              </button>
              <button
                onClick={() => setRepoUrl('https://github.com/nodejs/node')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium underline"
                disabled={loading}
              >
                Node.js
              </button>
              <button
                onClick={() => setRepoUrl('https://github.com/django/django')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium underline"
                disabled={loading}
              >
                Django
              </button>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mx-8 md:mx-10 mb-8 p-5 bg-red-50 border-2 border-red-200 rounded-2xl flex items-start space-x-3 animate-pulse">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-red-800 font-bold mb-1">Error</h4>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="p-16 text-center bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="inline-block relative">
                <Loader2 className="w-20 h-20 text-blue-600 animate-spin mx-auto mb-6" />
                <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Repository...</h3>
              <p className="text-gray-600 text-lg mb-4">This may take a few moments</p>
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-pink-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          )}

          {/* Results Display */}
          {result && !loading && (
            <div className="p-8 md:p-10 space-y-6 bg-gradient-to-br from-white to-gray-50">
              {/* Success Header */}
              <div className="flex items-center space-x-3 pb-6 border-b-2 border-gray-200">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-gray-900">Analysis Complete!</h2>
                  <p className="text-gray-600">Your repository has been successfully analyzed</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                      <FileCode className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800">Files Analyzed</h3>
                  </div>
                  <p className="text-4xl font-black text-blue-600">{result.files_count || 0}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800">Code Chunks</h3>
                  </div>
                  <p className="text-4xl font-black text-purple-600">{result.chunks_count || 0}</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800">Status</h3>
                  </div>
                  <p className="text-2xl font-black text-green-600">{result.status || 'Success'}</p>
                </div>
              </div>

              {/* Summary Section */}
              {result.summary && (
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Architecture Summary</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">{result.summary}</p>
                </div>
              )}

              {/* Insights Section */}
              {result.insights && result.insights.length > 0 && (
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Key Insights</h3>
                  </div>
                  <div className="space-y-4">
                    {result.insights.map((insight, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <ChevronRight className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-gray-700 leading-relaxed pt-1">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button
                  onClick={() => {
                    setResult(null);
                    setRepoUrl('');
                    setError(null);
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Analyze Another Repository
                </button>
                <button className="flex-1 bg-white text-gray-700 px-6 py-4 rounded-2xl font-bold border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                  Download Report
                </button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !result && !error && (
            <div className="py-20 text-center bg-gradient-to-br from-gray-50 to-blue-50">
              <Github className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">Ready to Analyze</h3>
              <p className="text-gray-500 text-lg">Enter a repository URL above to begin analysis</p>
            </div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Brain className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">AI-Powered</h4>
            <p className="text-gray-600 text-sm">Advanced LLM analysis for deep insights</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Package className="w-7 h-7 text-purple-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Smart Chunking</h4>
            <p className="text-gray-600 text-sm">Intelligent code segmentation</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
            <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Activity className="w-7 h-7 text-pink-600" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Real-Time</h4>
            <p className="text-gray-600 text-sm">Fast processing and instant results</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlatformPage;