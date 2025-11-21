import React from 'react';
import Image from 'next/image';
import groupImage from '../assets/Group1000002243.png';

export default function EmailComparisonSection() {
  const features = [
    {
      title: 'Security:',
      text: 'Free services offer only basic protection. Byteshifted includes advanced spam filters, virus protection, and enterprise-grade encryption.'
    },
    {
      title: 'Branding:',
      text: 'Free emails look generic (yourname@gmail.com). Byteshifted gives you a professional identity (you@yourcompany.com) that builds trust.'
    },
    {
      title: 'Storage:',
      text: 'Free inboxes have tight limits. Byteshifted scales with you — from 5GB to fully customized storage.'
    },
    {
      title: 'Collaboration:',
      text: 'Free tools lack teamwork features. Byteshifted provides shared calendars, contacts, and tasks.'
    },
    {
      title: 'Support:',
      text: 'Free email means self-service only. Byteshifted offers priority and even 24/7 support, depending on your plan.'
    }
  ];

  return (
    <section className="w-full bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative w-full h-full flex items-center justify-center">
            <Image 
              src={groupImage}
              alt="Email Hosting Comparison"
              className="w-full h-auto object-contain"
              priority
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-left">
              <span className="text-white">Free Email</span>{' '}
              <span className="text-green-400">vs</span>{' '}
              <span className="text-white">Byteshifted Hosting</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-10 text-left">
              Many people start with free providers like Gmail or Yahoo, but the difference compared to Byteshifted is clear.
            </p>

            <div className="space-y-4 text-gray-300 text-left">
  {features.map((feature, index) => (
    <p key={index} className="text-left">
      <span className="font-semibold text-white-400">{feature.title}</span> {feature.text}
    </p>
  ))}
</div>

            <p className="mt-10 text-lg text-gray-300 text-left">
              With Byteshifted, you get credibility, security, and scalability that free email services simply can't match.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
