import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import professionalBranding from '../assets/Gemini_Generated_Image_b51edeb51edeb51e.png';
import seamlessCollaboration from '../assets/AdobeExpressfile.png';

export default function WhyChooseSection() {
  const features = [
    {
      title: 'Professional Branding',
      description: 'A branded domain email instantly elevates your business image. Instead of blending in with personal accounts, your communication looks polished and reliable.',
      image: professionalBranding,
    },
    {
      title: 'Seamless Collaboration',
      description: 'Byteshifted turns email into a productivity hub. Share calendars, manage contacts, and align effortlessly within your inbox.',
      image: seamlessCollaboration,
    }
  ];

  return (
    <section className="w-full bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-500">Byteshifted</span> Email Hosting?
            </h2>
            
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              At Byteshifted, we believe business email should do more than just send and receive messages, it should help you build trust, protect sensitive data, and keep your team connected. Our hosting solutions are designed with modern businesses in mind, giving you a platform that scales as you grow.
            </p>
            
            <button className="group flex items-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-1">
              Upgrade Your Email Now!
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right Columns - Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-500/10 rounded-full filter blur-3xl -z-10"></div>
            <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-green-500/10 rounded-full filter blur-3xl -z-10"></div>
            
            {features.map((feature, index) => (
              <div 
                key={index}
                className="relative bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-gray-800/50 hover:border-gray-700/70 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{feature.description}</p>
                  </div>
                  
                  <div className="mt-6">
                    <div className="h-48 -mx-8 -mb-8 relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${
                        index === 0 ? 'from-blue-500/20 to-cyan-500/20' : 
                        index === 1 ? 'from-green-500/20 to-emerald-500/20' : 
                        'from-purple-500/20 to-indigo-500/20'
                      }`}>
                        <div className="absolute inset-0 flex items-center justify-center p-2">
                          <div className="relative w-full h-full">
                            <Image 
                              src={feature.image} 
                              alt={feature.title}
                              fill
                              className="object-contain p-4"
                              sizes="(max-width: 768px) 100vw, 50vw"
                              priority
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
