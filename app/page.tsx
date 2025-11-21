"use client";

import { motion } from "framer-motion";
import { 
  Mail, Shield, Zap, Cloud, MessageSquare, FileText, Inbox, Send, MailCheck, 
  MailWarning, MailPlus, MailMinus, MailX, MailSearch, MailQuestion, MailOpen, 
  Mailbox, HardDrive, HardDriveDownload, HardDriveUpload, Server, Database, 
  CloudOff, CloudLightning, CloudRain, CloudSnow, CloudSun, CloudDrizzle, 
  CloudFog, CloudRainWind, Cloudy, Droplets, Umbrella, Wind, CloudMoon, CloudSunRain, CloudyIcon 
} from "lucide-react";
import { useEffect, useState } from "react";

const EmailIcons = [
  Mail, Cloud, MessageSquare, FileText, Inbox, Send, MailCheck, MailWarning,
  MailPlus, MailMinus, MailX, MailSearch, MailQuestion, MailOpen, 
  Mailbox, HardDrive, HardDriveDownload, HardDriveUpload, Server,
  Database, CloudOff, CloudLightning, CloudRain, CloudSnow, CloudSun, 
  CloudDrizzle, CloudFog, CloudRainWind, Cloudy, Droplets, Umbrella, 
  Wind, CloudMoon, CloudSunRain
];

const getRandomIcon = () => {
  const randomIndex = Math.floor(Math.random() * EmailIcons.length);
  return EmailIcons[randomIndex];
};

import FeaturesSection from './components/features-section';
import PricingCards from './components/pricing-cards';
import WhyChooseSection from './components/why-choose-section';
import EmailComparisonSection from './components/email-comparison-section';
import UpgradeBanner from './components/upgrade-banner';
import Footer from './components/footer';
export default function Home() {
  // Generate icon grid data
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Create 5 primary icons for the front row
  const primaryIcons = [
    { name: 'Gmail', Icon: Mail },
    { name: 'Outlook', Icon: Inbox },
    { name: 'Yahoo', Icon: MailOpen },
    { name: 'iCloud', Icon: Cloud },
    { name: 'ProtonMail', Icon: Shield }
  ];

  // Generate 35 more random icons for the tunnel effect
  const tunnelIcons = Array.from({ length: 35 }, (_, i) => ({
    id: `icon-${i}`,
    Icon: getRandomIcon(),
    depth: 1 + Math.floor(i / 5) * 0.5, // Increase depth for each row
    row: Math.floor(i / 5) + 1, // Group into rows of 5
    position: i % 5 // Position in row (0-4)
  }));

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Spotlight effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent w-full h-full"></div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center">
        {/* Email Hosting Label */}
        <motion.span 
          className="inline-block bg-green-500/20 text-green-400 text-base sm:text-lg font-medium px-4 py-1.5 rounded-full mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Email Hosting
        </motion.span>

        {/* Main Headline */}
        <motion.h1 
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="text-white">Professional</span>
          <span className="text-green-500">.</span>
          <br className="sm:hidden" />
          <span className="text-white"> Secure</span>
          <span className="text-green-500">.</span>
          <br className="sm:hidden" />
          <span className="text-white"> Scalable</span>
          <span className="text-green-500">.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Your email is the front door to your business. With Byteshifted, you get branded, secure, and reliable email hosting designed to grow with you — whether you're a freelancer, a startup, or an enterprise.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-20 sm:mb-32"
        >
          <button className="bg-white text-black hover:bg-gray-200 font-medium text-lg px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
            Get Started Today
          </button>
        </motion.div>

        {/* 3D Icon Tunnel Container */}
        <div className="relative w-full max-w-4xl mx-auto mt-20 md:mt-32 overflow-visible">
          {/* Main 3D Container */}
          <div
            className="relative w-full h-full"
            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
          >
            {/* Tunnel Rows Container */}
            <div
              className="relative left-1/2 -translate-x-1/2 flex flex-col items-center"
              style={{
                transform: 'rotateX(-40deg)', // bottom-to-top perspective
                transformStyle: 'preserve-3d',
                paddingBottom: '2rem',
              }}
            >
              {/* Tunnel Rows */}
              {[0, 1, 2, 3, 4].map((row) => {
                const scale = 1 - row * 0.1; // front row largest, back rows smaller
                const translateZ = -row * 280; // push backward in Z
                const translateY = row * -50; // move upward
                const opacity = 1 - row * 0.15;
                const gap = 3.5 * (1 - row * -0.6) + 'rem'; // reduce spacing for narrowing effect

                return (
                  <div
                    key={row}
                    className="flex justify-center items-center w-full"
                    style={{
                      transform: `translateZ(${translateZ}px) translateY(${translateY}px) scale(${scale})`,
                      opacity: opacity,
                      gap: gap,
                      zIndex: 10 - row,
                    }}
                  >
                    {[0, 1, 2, 3, 4].map((pos) => {
                      const Icon = EmailIcons[(row * 5 + pos) % EmailIcons.length];
                      return (
                        <div key={`${row}-${pos}`} className="flex flex-col items-center">
                          <div
                            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-[0_10px_20px_-5px_rgba(0,0,0,0.2)]"
                          >
                            <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              {/* Floor Reflection */}
              <div
                className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/50 to-transparent -z-10"
                style={{
                  transform: 'rotateX(90deg) translateZ(-100px)',
                  transformOrigin: 'top center',
                  opacity: 0.2,
                }}
              />
            </div>
          </div>
        </div>
        {/* Add this right after the icons tunnel section */}
<div className="relative z-50 w-full max-w-7xl mx-auto px-4 py-20">
  <div className="text-center">
    <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">
      Reimagining Email Hosting
    </h2>
    <p className="text-gray-400 text-base mb-8 max-w-2xl mx-auto">
     We have combined enterprise level security with scalable solutions to give businesses of all sizes a professional edge.    </p>
    <button className="bg-white text-black font-medium rounded-full px-8 py-3 hover:bg-gray-100 transition-colors">
      Explore More Packages
    </button>
  </div>
</div>


        {/* Features Section */}
        <FeaturesSection />
        <PricingCards />
        <WhyChooseSection />
        <EmailComparisonSection/>
        <UpgradeBanner />
      </div>
      <Footer />
    </div>
  );
}
