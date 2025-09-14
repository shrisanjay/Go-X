import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Go-X has revolutionized our hiring process. The emotion detection and candidate scoring features help us identify the best candidates beyond just their answers. We've improved our hiring accuracy by 40%.",
      author: "Sarah Chen",
      role: "Head of Talent Acquisition",
      company: "TechVision Corp",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      quote: "The physiological tracking feature is a game-changer for our sales team. We can see when prospects are stressed or engaged, allowing us to adjust our approach in real-time. Our close rate has increased by 35%.",
      author: "Michael Rodriguez",
      role: "VP of Sales",
      company: "CloudScale Solutions",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      quote: "As an HR manager, Go-X gives me insights I never had before. The bias detection and fairness metrics ensure our interview process is equitable, while the comprehensive reports help us make data-driven decisions.",
      author: "Amanda Foster",
      role: "HR Manager",
      company: "InnovateNow Inc",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Active Users" },
    { number: "500+", label: "Enterprise Clients" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how Go-X is transforming meetings and decision-making across industries
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-700">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <Quote className="h-8 w-8 text-indigo-400 mb-4" />
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                  <div className="text-sm text-indigo-400">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-800 rounded-2xl shadow-lg p-8 mb-16 border border-gray-700">
          <h3 className="text-2xl font-bold text-center text-white mb-8">Enterprise Ready</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="border-r border-gray-600 last:border-r-0">
                <div className="text-3xl font-bold text-indigo-400 mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Meetings?</h3>
            <p className="text-indigo-200 mb-6 max-w-2xl mx-auto">
              Join thousands of professionals who are already using Go-X to make better decisions 
              with AI-powered meeting intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;