import React from 'react';
import { UserCheck, TrendingUp, Users, Shield } from 'lucide-react';

const UseCases = () => {
  const useCases = [
    {
      icon: <UserCheck className="h-12 w-12" />,
      title: "Recruitment & HR",
      description: "Perfect candidate assessment with Zai AI recruiter",
      features: [
        "Emotion and stress level analysis during interviews",
        "Candidate recommendation scoring",
        "Bias detection and fairness metrics",
        "Comprehensive interview reports"
      ],
      image: "/Screenshot 2025-09-14 121913.png",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Sales Teams",
      description: "Close more deals with behavioral insights",
      features: [
        "Client engagement and interest scoring",
        "Objection detection and sentiment tracking",
        "Deal probability analysis",
        "Personalized follow-up recommendations"
      ],
      image: "/Screenshot 2025-09-14 121522.png",
      color: "from-green-500 to-teal-600"
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Team Collaboration",
      description: "Improve meeting effectiveness and team dynamics",
      features: [
        "Participation balance monitoring",
        "Team mood and energy tracking",
        "Meeting efficiency scoring",
        "Conflict detection and resolution suggestions"
      ],
      image: "/Screenshot 2025-09-14 121810.png",
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section id="use-cases" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transforming Meetings Across Industries
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From recruitment to sales to team collaboration, Go-X provides valuable insights 
            that help professionals make better decisions and achieve better outcomes.
          </p>
        </div>

        <div className="space-y-16">
          {useCases.map((useCase, index) => (
            <div 
              key={index} 
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${useCase.color} text-white mb-6`}>
                  {useCase.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{useCase.title}</h3>
                <p className="text-xl text-gray-300 mb-6">{useCase.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {useCase.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                  Learn More
                </button>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="bg-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
                  <img 
                    src={useCase.image} 
                    alt={`${useCase.title} Interface`}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg inline-block border border-gray-700">
            <div className="flex items-center justify-center space-x-8 text-gray-500">
              <Shield className="h-12 w-12" />
              <div>
                <div className="text-2xl font-bold text-white mb-2">Enterprise Ready</div>
                <p className="text-gray-300">SOC 2 compliant, GDPR ready, and trusted by Fortune 500 companies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;