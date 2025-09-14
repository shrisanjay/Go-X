import React from 'react';
import { Brain, FileText, Heart, Zap, Globe, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "AI Meeting Summaries",
      description: "Automatically generate comprehensive meeting notes, action items, and key decisions with context-aware AI.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Emotion & Non-verbal Analysis",
      description: "Decode facial expressions, body language, and tone to understand participant engagement and sentiment.",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Physiological Tracking",
      description: "Monitor heart rate, respiration, stress levels, and blood pressure for deeper insights into participant state.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Live Audio/Visual Cues",
      description: "Get real-time notifications and insights during meetings to adjust your approach and improve outcomes.",
      color: "from-yellow-500 to-orange-600"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Multi-platform Integration",
      description: "Works seamlessly with Zoom, Google Meet, Microsoft Teams, and other popular meeting platforms.",
      color: "from-green-500 to-teal-600"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Advanced Speaker Analytics",
      description: "Track speaking patterns, engagement levels, and participation dynamics across all meeting participants.",
      color: "from-indigo-500 to-purple-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Powerful Features That Set Us Apart
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Go-X doesn't just transcribe meetings – it understands them. Our AI analyzes human behavior, 
            emotions, and physiological responses to give you insights no other platform can provide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow group border border-gray-700"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Experience the Future of Meetings?</h3>
          <p className="text-indigo-200 mb-6 max-w-2xl mx-auto">
            Join thousands of professionals who are already using Go-X to transform their meeting experiences 
            and make better decisions with AI-powered insights.
          </p>
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;