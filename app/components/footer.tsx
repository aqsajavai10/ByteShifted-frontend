import React from 'react';
import { Mail, Phone, Heart, Linkedin, Instagram, MessageCircle, Twitter } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white relative overflow-hidden">
      {/* Decorative swirls */}
      <div className="absolute left-0 top-1/4 w-64 h-64 bg-gradient-to-br from-green-500/10 to-transparent rounded-full filter blur-3xl -translate-x-1/2"></div>
      <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-gradient-to-tl from-green-500/10 to-transparent rounded-full filter blur-3xl translate-x-1/2"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Contact Form */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-2xl font-medium text-white mb-6">Send us a Message</h3>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <textarea
                  placeholder="How we can help you?"
                  rows={4}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-green-400 hover:bg-green-500 text-black font-medium py-3 px-6 rounded-full transition-colors duration-300"
              >
                Send
              </button>
            </form>
          </div>

          {/* Right Column - Consultation CTA */}
          <div className="flex flex-col justify-center pl-0 lg:pl-12">
            <h3 className="text-2xl font-bold text-white mb-4">Schedule a Free Consultation</h3>
            <p className="text-gray-300 mb-6">Or apply as a digital accessibility expert</p>
            <div className="flex items-center text-green-400">
              <Heart className="w-5 h-5 mr-2" />
              <span className="text-white">We are an accessible workplace. People with disabilities are welcome to apply.</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-12"></div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Branding/Contact Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">ByteShifted</h3>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 mr-2" />
                <span>hello@byteshifted.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-4 h-4 mr-2" />
                <span>+45 60 47 52 64</span>
              </div>
            </div>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">What We Do</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Cookies</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">What We Do</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-sm text-gray-500 text-center">
            © 2025 Byteshifted. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
