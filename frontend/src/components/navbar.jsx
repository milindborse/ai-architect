import React, { useState } from 'react';
import { Menu, X, Brain } from 'lucide-react';

function Navbar({ currentPage, setCurrentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <div className="relative">
              <Brain className="w-9 h-9 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-blue-600 blur-lg opacity-0 group-hover:opacity-30 transition-opacity"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              CodeAtlas
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`relative ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors font-semibold text-base group`}
            >
              Home
              {currentPage === 'home' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('platform')}
              className={`relative ${currentPage === 'platform' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors font-semibold text-base group`}
            >
              Platform
              {currentPage === 'platform' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('platform')}
              className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-7 py-2.5 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? 
              <X className="w-6 h-6 text-gray-700" /> : 
              <Menu className="w-6 h-6 text-gray-700" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <button 
              onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-lg ${currentPage === 'home' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'} transition-colors font-semibold`}
            >
              Home
            </button>
            <button 
              onClick={() => { setCurrentPage('platform'); setMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-lg ${currentPage === 'platform' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'} transition-colors font-semibold`}
            >
              Platform
            </button>
            <button 
              onClick={() => { setCurrentPage('platform'); setMobileMenuOpen(false); }}
              className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-lg font-semibold shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;