import React from 'react';
import { Github, Brain, Zap, FileCode, GitBranch, Users, ChevronRight, Sparkles, Code2, Search } from 'lucide-react';

function HomePage({ setCurrentPage }) {
  const features = [
    {
      icon: <Github className="w-7 h-7" />,
      title: "Repository Ingestion",
      description: "Clone and analyze public GitHub repositories with intelligent code parsing and structure detection",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Brain className="w-7 h-7" />,
      title: "AI-Powered Analysis",
      description: "Advanced LLM reasoning to understand architecture patterns and system design decisions",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FileCode className="w-7 h-7" />,
      title: "Smart Code Chunking",
      description: "Intelligent code segmentation with multi-language detection and context preservation",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <GitBranch className="w-7 h-7" />,
      title: "Dependency Mapping",
      description: "Visualize component relationships, module interactions, and system dependencies clearly",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "Onboarding Mode",
      description: "Perfect for new engineers to understand complex codebases and accelerate onboarding",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Search className="w-7 h-7" />,
      title: "Vector Search",
      description: "Lightning-fast semantic search across your entire codebase using AI embeddings",
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>

        <div className="relative pt-32 pb-24 px-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 mb-6 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 fade-in">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-bold text-sm tracking-wide">AI-POWERED CODE ANALYSIS</span>
            </div>
            
            {/* Main heading */}
            <h1 className="text-6xl md:text-8xl font-black mb-6 fade-in" style={{animationDelay: '0.1s'}}>
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                CodeAtlas
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-4xl mx-auto leading-relaxed font-medium fade-in" style={{animationDelay: '0.2s'}}>
              Understand Real-World Codebases Like a <span className="text-blue-600 font-bold">Senior Engineer</span>
            </p>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed fade-in" style={{animationDelay: '0.3s'}}>
              An AI system that analyzes repository architecture, explains module responsibilities, 
              and provides engineering onboarding guidance
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in" style={{animationDelay: '0.4s'}}>
              <button 
                onClick={() => setCurrentPage('platform')}
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3"
              >
                <span className="relative z-10">Try Platform Now</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button className="group bg-white text-gray-700 px-10 py-4 rounded-full text-lg font-bold border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3 shadow-lg">
                <Code2 className="w-6 h-6" />
                <span>View Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto fade-in" style={{animationDelay: '0.5s'}}>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">1000+</div>
                <div className="text-gray-600 font-medium">Repositories Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">50K+</div>
                <div className="text-gray-600 font-medium">Code Files Processed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent mb-2">99.9%</div>
                <div className="text-gray-600 font-medium">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Everything you need to understand complex codebases at a system level
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="group relative p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-5 text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {feature.description}
                  </p>
                </div>

                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How to Use Section */}
      <div className="py-24 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Get architectural insights in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-20"></div>

            {[
              { 
                step: '01', 
                title: 'Paste Repository URL', 
                desc: 'Simply paste any public GitHub repository URL into our platform',
                icon: <Github className="w-8 h-8" />
              },
              { 
                step: '02', 
                title: 'AI Analysis', 
                desc: 'Our AI analyzes the codebase structure, dependencies, and architecture patterns',
                icon: <Brain className="w-8 h-8" />
              },
              { 
                step: '03', 
                title: 'Get Insights', 
                desc: 'Receive detailed architecture insights, documentation, and onboarding guidance',
                icon: <Zap className="w-8 h-8" />
              }
            ].map((item, idx) => (
              <div key={idx} className="relative text-center group">
                <div className="relative inline-block mb-6">
                  <div className="w-28 h-28 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-2xl group-hover:scale-110 transition-transform duration-300 relative z-10">
                    {item.step}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  
                  {/* Icon badge */}
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100">
                    <div className="text-blue-600">
                      {item.icon}
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-sm mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <button 
              onClick={() => setCurrentPage('platform')}
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3"
            >
              <span className="relative z-10">Start Analyzing Now</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Brain className="w-10 h-10 text-blue-400" />
              <span className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                CodeAtlas
              </span>
            </div>
            <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
              AI-Powered Architecture Analysis for Modern Codebases
            </p>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500">
              © 2025 CodeAtlas. Built with <span className="text-red-500">❤</span> for developers worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;