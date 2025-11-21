"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, Leaf, BarChart2, Clock, Server, Lock } from "lucide-react";
import Image from 'next/image';
import businessImage from "../assets/Gemini_Generated_Image_8dz9658dz9658dz9 1.png";

const features = [
  {
    icon: <Globe className="w-8 h-8 text-green-400" />,
    
    position: "left-1/2 top-25 -translate-x-1/2",
    image: businessImage,
    imageAlt: "Businesses Supported"
  },
  {
    icon: <Server className="w-8 h-8 text-green-400" />,
    title: "Reliable",
    description: "Uptime & Fast Support",
    position: "left-1/2 bottom-25 -translate-x-1/2",
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-green-400" />,
    title: "95%",
    description: "150+ businesses supported across industries",
    position: "left-60 top-1/2 -translate-y-1/2",
  },
  {
    icon: <Zap className="w-8 h-8 text-green-400" />,
    title: "5x",
    description: "Faster Email Delivery",
    position: "left-60 bottom-1/9 translate-y-1/2",
  },
  {
    icon: <Clock className="w-8 h-8 text-green-400" />,
    title: "99.9%",
    description: "Uptime Guarantee",
    position: "right-60 top-1/2 -translate-y-1/2",
  },
  {
    icon: <Shield className="w-8 h-8 text-green-400" />,
    title: "100%",
    description: "Encrypted Connections",
    position: "right-60 bottom-1/9 translate-y-1/2",
  },
  {
    icon: <Lock className="w-8 h-8 text-green-400" />,
    title: "Secure",
    description: "End-to-End",
    position: "left-1 top-1/2 -translate-y-1/5",
  },
  {
    icon: <Leaf className="w-8 h-8 text-green-400" />,
    title: "Eco",
    description: "Green Hosting",
    position: "right-1 top-1/2 -translate-y-1/5",
  },
];

export default function FeaturesSection() {
  return (
    <div className="relative w-full bg-black" style={{ transform: 'translateZ(0)' }}>
      {/* Centered green blurred triangle */}
     <svg
  className="absolute w-[1000px] h-[700px] top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
  viewBox="0 0 1000 700"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="triangleGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#85B3FF" stopOpacity="0.3" />
      <stop offset="50%" stopColor="#A6FFD1" stopOpacity="0.3" />
      <stop offset="100%" stopColor="white" stopOpacity="0" />
    </linearGradient>
    <filter id="blurFilter" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="30" />
    </filter>
  </defs>
  <polygon
    points="500,0 0,700 1000,700"
    fill="url(#triangleGradient)"
    filter="url(#blurFilter)"
  />
</svg>




      <div className="relative z-50 w-full max-w-7xl mx-auto px-4 py-20">
        <div className="relative w-full min-h-[800px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`absolute ${feature.position} w-56 p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 h-[18rem]`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex flex-col items-start gap-3 h-full">
                {feature.image ? (
                  <div className="w-[120%] h-90 -mt-6 -mx-4 mb-2 overflow-hidden relative flex items-center justify-center bg-black/10 rounded-lg">
                    <Image 
                      src={feature.image} 
                      alt={feature.imageAlt}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority
                    />
                  </div>
                ) : (
                  <div className="p-2 bg-green-400/10 rounded-lg">
                    {feature.icon}
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
