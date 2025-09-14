import React from 'react';
import { Play, ArrowRight, Zap, Brain, Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:pr-8">
            <div className="inline-flex items-center bg-indigo-900/50 text-indigo-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-indigo-800">
              <Zap className="h-4 w-4 mr-2" />
              AI-Powered Meeting Intelligence
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Decode Meetings.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Understand People.
              </span>{' '}
              Drive Impact.
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Go beyond transcription with AI that reads emotions, tracks physiological signals, 
              and provides live insights across Zoom, Teams, and Google Meet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center group">
                Request Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-400 transition-colors flex items-center justify-center group">
                <Play className="mr-2 h-5 w-5" />
                Watch Video
              </button>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center">
                <Brain className="h-5 w-5 text-indigo-400 mr-2" />
                Emotion Detection
              </div>
              <div className="flex items-center">
                <Heart className="h-5 w-5 text-purple-400 mr-2" />
                Physiological Tracking
              </div>
              <div className="flex items-center">
                <Zap className="h-5 w-5 text-indigo-400 mr-2" />
                Real-time Cues
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
              <div className="bg-gray-900 px-4 py-3 flex items-center space-x-2 border-b border-gray-700">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="text-white text-sm ml-4">Hemaja-interview</div>
              </div>
              <img 
                src="/Screenshot 2025-09-14 121715.png" 
                alt="Go-X Meeting Interface" 
                className="w-full h-auto"
              />
            </div>
            
            {/* Floating analytics cards */}
            <div className="absolute -right-4 -top-4 bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-600 animate-bounce">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-white">75% Recommended</span>
              </div>
            </div>
            
            <div className="absolute -left-4 bottom-8 bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-600 animate-pulse">
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span className="text-sm font-medium text-white">HR: 63 bpm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;