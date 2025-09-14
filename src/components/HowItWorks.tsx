import React from 'react';
import { Video, Brain, BarChart3, Download } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Video className="h-12 w-12" />,
      title: "Join Your Meeting",
      description: "Connect Go-X to any Zoom, Google Meet, or Microsoft Teams meeting with a single click.",
      step: "01"
    },
    {
      icon: <Brain className="h-12 w-12" />,
      title: "AI Analyzes in Real-time",
      description: "Our AI listens, watches, and tracks physiological signals to understand participant behavior and engagement.",
      step: "02"
    },
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "Get Live Insights",
      description: "Receive real-time visual and audio cues about participant emotions, stress levels, and engagement.",
      step: "03"
    },
    {
      icon: <Download className="h-12 w-12" />,
      title: "Access Comprehensive Reports",
      description: "Get detailed post-meeting summaries with actionable insights and recommendations.",
      step: "04"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How Go-X Works
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your meetings in four simple steps with our intelligent AI platform
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute -top-4 -right-4 bg-indigo-600 text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                    {step.step}
                  </div>
                  <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 p-6 rounded-2xl text-indigo-400 mb-6 hover:scale-105 transition-transform border border-indigo-800">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-indigo-800 to-purple-800 transform -translate-y-1/2 z-0">
                  <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-2 h-2 bg-indigo-500 rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">See Go-X in Action</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Watch how Go-X analyzes meeting participants in real-time, providing insights that help you 
              understand not just what people say, but how they feel and engage.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                Real-time emotion detection and sentiment analysis
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                Physiological monitoring for stress and engagement
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                Instant meeting summaries and action items
              </li>
            </ul>
          </div>
          
          <div className="relative">
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700">
              <div className="bg-gray-900 px-4 py-2 flex items-center space-x-2 border-b border-gray-700">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <img 
                src="/Screenshot 2025-09-14 121810.png" 
                alt="Go-X Health Metrics Interface" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;