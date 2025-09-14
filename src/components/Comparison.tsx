import React from 'react';
import { Check, X, Star } from 'lucide-react';

const Comparison = () => {
  const competitors = [
    { name: 'Go-X', isGox: true },
    { name: 'Otter.ai', isGox: false },
    { name: 'Grain', isGox: false },
    { name: 'Gong', isGox: false },
    { name: 'Zoom IQ', isGox: false },
    { name: 'MS Copilot', isGox: false }
  ];

  const features = [
    { name: 'Meeting Transcription', values: [true, true, true, true, true, true] },
    { name: 'Meeting Summaries', values: [true, true, true, true, true, true] },
    { name: 'Action Item Extraction', values: [true, true, true, true, true, true] },
    { name: 'Emotion Detection', values: [true, false, false, false, false, false] },
    { name: 'Non-verbal Cue Analysis', values: [true, false, false, false, false, false] },
    { name: 'Physiological Tracking', values: [true, false, false, false, false, false] },
    { name: 'Real-time Visual Cues', values: [true, false, false, false, false, false] },
    { name: 'Real-time Audio Alerts', values: [true, false, false, false, false, false] },
    { name: 'Stress Level Monitoring', values: [true, false, false, false, false, false] },
    { name: 'Multi-platform Integration', values: [true, true, false, false, true, true] },
    { name: 'Candidate Scoring (HR)', values: [true, false, false, false, false, false] },
    { name: 'Biometric Verification', values: [true, false, false, false, false, false] }
  ];

  return (
    <section id="comparison" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How Go-X Compares to Competitors
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            While others focus on basic transcription, Go-X delivers the complete picture of your meetings 
            with advanced AI that understands human behavior and emotions.
          </p>
        </div>

        <div className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-700">
                  <th className="text-left py-4 px-6 font-semibold text-white">Features</th>
                  {competitors.map((competitor, index) => (
                    <th key={index} className={`text-center py-4 px-4 font-semibold ${
                      competitor.isGox 
                        ? 'text-white bg-gradient-to-r from-indigo-600 to-purple-600' 
                        : 'text-white'
                    }`}>
                      {competitor.isGox && <Star className="inline h-4 w-4 mr-1" />}
                      {competitor.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, featureIndex) => (
                  <tr key={featureIndex} className={featureIndex % 2 === 0 ? 'bg-gray-800' : 'bg-gray-750'}>
                    <td className="py-4 px-6 font-medium text-white">{feature.name}</td>
                    {feature.values.map((hasFeature, valueIndex) => (
                      <td key={valueIndex} className="text-center py-4 px-4">
                        {hasFeature ? (
                          <Check className={`h-5 w-5 mx-auto ${
                            competitors[valueIndex].isGox ? 'text-indigo-400' : 'text-green-400'
                          }`} />
                        ) : (
                          <X className="h-5 w-5 text-gray-500 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-xl p-6 border-2 border-indigo-700">
            <h3 className="text-xl font-bold text-indigo-300 mb-3">Why Choose Go-X?</h3>
            <ul className="space-y-2 text-indigo-200">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-indigo-400 mr-2 mt-0.5 flex-shrink-0" />
                <span>Only platform with emotion & physiological tracking</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-indigo-400 mr-2 mt-0.5 flex-shrink-0" />
                <span>Real-time insights during meetings</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-indigo-400 mr-2 mt-0.5 flex-shrink-0" />
                <span>AI-powered candidate scoring for HR</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-3">Traditional Competitors</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <X className="h-5 w-5 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Limited to transcription & basic summaries</span>
              </li>
              <li className="flex items-start">
                <X className="h-5 w-5 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>No emotional or behavioral insights</span>
              </li>
              <li className="flex items-start">
                <X className="h-5 w-5 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Post-meeting analysis only</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-900/30 rounded-xl p-6 border-2 border-green-700">
            <h3 className="text-xl font-bold text-green-300 mb-3">The Go-X Advantage</h3>
            <div className="text-3xl font-bold text-green-400 mb-2">3x</div>
            <p className="text-green-200">
              More actionable insights than traditional meeting platforms with our 
              advanced AI behavioral analysis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;