// app/components/pricing-cards.tsx
import React from 'react';
import { Check, User, Mail, Shield, HardDrive, Star } from 'lucide-react';

const PricingCards = () => {
  const plans = [
    {
      name: 'Prime Mail',
      subtitle: 'Basic Package',
      price: '$200',
      description: 'For individuals and small teams who need credibility without complexity.',
      features: [
        { icon: <User className="w-4 h-4" />, text: '1-10 users' },
        { icon: <Mail className="w-4 h-4" />, text: 'Branded domain email' },
        { icon: <Shield className="w-4 h-4" />, text: 'Basic spam & virus protection' },
        { icon: <HardDrive className="w-4 h-4" />, text: '5GB storage per inbox' }
      ],
      perfectFor: [
        'Freelancers moving away from Gmail/Yahoo',
        'Startups needing a professional look on a budget'
      ],
      popular: false,
      gradient: 'from-green-400 to-blue-500'
    },
    {
      name: 'Velocity Mail',
      subtitle: 'Professional Package',
      price: '$400',
      description: 'For growing businesses that need more power and control.',
      features: [
        { icon: <User className="w-4 h-4" />, text: '11-50 users' },
        { icon: <Mail className="w-4 h-4" />, text: 'Branded domain email' },
        { icon: <Shield className="w-4 h-4" />, text: 'Advanced security' },
        { icon: <HardDrive className="w-4 h-4" />, text: '25GB storage per inbox' }
      ],
      perfectFor: [
        'Growing teams with increasing email needs',
        'Businesses requiring better security'
      ],
      popular: false,
      gradient: 'from-blue-400 to-green-500'
    },
    {
      name: 'Fusion Mail',
      subtitle: 'Enterprise Package',
      price: '$800',
      description: 'For large organizations with complex email needs.',
      features: [
        { icon: <User className="w-4 h-4" />, text: 'Unlimited users' },
        { icon: <Mail className="w-4 h-4" />, text: 'Custom domain email' },
        { icon: <Shield className="w-4 h-4" />, text: 'Enterprise-grade security' },
        { icon: <HardDrive className="w-4 h-4" />, text: 'Unlimited storage' }
      ],
      perfectFor: [
        'Large enterprises',
        'Organizations with strict compliance needs'
      ],
      popular: true,
      gradient: 'from-purple-400 to-blue-500'
    }
  ];

  return (
    <div className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className="relative bg-gray-900/50 rounded-xl p-8 shadow-xl border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 backdrop-blur-md"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-medium px-4 py-1 rounded-full flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  <span>Popular Choice</span>
                </div>
              )}
              
              <div className={`h-40 -mx-8 -mt-8 mb-6 rounded-t-xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center`}>
                {/* Placeholder for the abstract graphic */}
                <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm"></div>
              </div>
              
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="text-gray-400 text-sm">{plan.subtitle}</p>
              
              <div className="my-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400">/month</span>
                <p className="text-gray-400 text-sm mt-2">{plan.description}</p>
              </div>
              
              <div className="border-t border-gray-800 pt-6 mb-6">
                <h4 className="text-sm font-medium text-white mb-4">What you get:</h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-8">
                <h4 className="text-sm font-medium text-white mb-3">Perfect for:</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  {plan.perfectFor.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 mr-2"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="w-full py-3 px-6 border border-gray-600 text-white rounded-full hover:bg-white/5 transition-colors duration-200 font-medium">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingCards;