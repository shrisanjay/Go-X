import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900/95 backdrop-blur-sm shadow-lg border-b border-gray-800 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xl px-3 py-2 rounded-lg">
              Go-X
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="flex items-center text-gray-300 hover:text-indigo-400 transition-colors">
                Features <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
            <a href="#how-it-works" className="text-gray-300 hover:text-indigo-400 transition-colors">How it Works</a>
            <a href="#use-cases" className="text-gray-300 hover:text-indigo-400 transition-colors">Use Cases</a>
            <a href="#comparison" className="text-gray-300 hover:text-indigo-400 transition-colors">Comparison</a>
            <a href="#pricing" className="text-gray-300 hover:text-indigo-400 transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-300 hover:text-indigo-400 transition-colors">
              Sign In
            </button>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Request Demo
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 py-2 space-y-2">
            <a href="#features" className="block py-2 text-gray-300">Features</a>
            <a href="#how-it-works" className="block py-2 text-gray-300">How it Works</a>
            <a href="#use-cases" className="block py-2 text-gray-300">Use Cases</a>
            <a href="#comparison" className="block py-2 text-gray-300">Comparison</a>
            <a href="#pricing" className="block py-2 text-gray-300">Pricing</a>
            <div className="pt-4 pb-2 space-y-2">
              <button className="w-full text-left py-2 text-gray-300">Sign In</button>
              <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">Request Demo</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;