import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, Shield, ChevronRight } from 'lucide-react';
import homeHeroImg from '../assets/home-hero.png';

const Hero = ({ onNavigate }) => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-brand-50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] shadow-warm-lg overflow-hidden border border-cream-200"
        >
          <div className="p-8 md:p-12 flex flex-col items-center text-center">
            {/* Badge */}
            <div className="flex flex-col items-center mb-6">
              <div className="bg-white border border-brand-200 rounded-lg p-2 mb-2 shadow-sm">
                <span className="text-xl">🗳️</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-600 flex items-center">
                YOUR TRUSTED CIVIC ASSISTANT 🇮🇳
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-6 leading-tight font-poppins">
              Understand Voting. <span className="text-brand-500">Make Informed Decisions.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-brand-gray font-medium mb-10 max-w-2xl">
              Learn, simulate, and verify election knowledge in one place. Be a responsible voter — your vote, your voice.
            </p>

            {/* Hero Illustration */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-12 shadow-md">
              <img 
                src={homeHeroImg} 
                alt="Your Vote Your Voice" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
              <div className="flex flex-col items-center group cursor-pointer" onClick={() => onNavigate('simulator')}>
                <div className="w-14 h-14 rounded-full bg-cream-100 flex items-center justify-center text-brand-500 mb-4 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-sm">
                  <Play size={20} fill="currentColor" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Election Simulator</h3>
                <p className="text-xs text-brand-gray font-medium">Walk through real voting scenarios step-by-step. Learn by doing!</p>
              </div>

              <div className="flex flex-col items-center group cursor-pointer" onClick={() => onNavigate('voting-guide')}>
                <div className="w-14 h-14 rounded-full bg-cream-100 flex items-center justify-center text-brand-500 mb-4 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-sm">
                  <BookOpen size={20} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Voting Guide</h3>
                <p className="text-xs text-brand-gray font-medium">Get personalized voting checklist based on your age & state.</p>
              </div>

              <div className="flex flex-col items-center group cursor-pointer" onClick={() => onNavigate('myth-buster')}>
                <div className="w-14 h-14 rounded-full bg-cream-100 flex items-center justify-center text-brand-500 mb-4 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-sm">
                  <Shield size={20} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Myth Buster</h3>
                <p className="text-xs text-brand-gray font-medium">Verify election claims instantly. Fight misinformation with facts.</p>
              </div>
            </div>

            {/* CTA */}
            <button 
              onClick={() => onNavigate('simulator')}
              className="btn-primary w-full max-w-xs flex items-center justify-center space-x-2 group"
            >
              <span className="font-bold">Start Simulator</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
