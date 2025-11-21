import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import bannerImage from '../assets/Gemini_Generated_Image_jr4s7rjr4s7rjr4s 1.png';

const UpgradeBanner = () => {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-black rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl border border-gray-700/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text & CTA */}
            <div className="text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Upgrade?
              </h2>
              
              <p className="text-gray-300 text-base md:text-lg mb-6 max-w-2xl">
                With Byteshifted Email Hosting, you'll enjoy professional branding, enterprise-grade protection, and reliable performance, all at a price that scales with your business.
              </p>
              
              <button className="group flex items-center gap-2 bg-white text-black font-medium px-6 py-3 rounded-full hover:shadow-lg hover:shadow-white/20 transition-all duration-300 transform hover:-translate-y-0.5">
                Upgrade Your Email Now!
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
            
            {/* Right Column - Image */}
            <div className="relative w-full h-64 md:h-80 lg:h-96">
              <Image 
                src={bannerImage}
                alt="Upgrade to Byteshifted"
                className="object-contain w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpgradeBanner;
