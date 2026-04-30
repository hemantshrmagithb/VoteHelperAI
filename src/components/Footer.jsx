import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-cream-200 py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <a href="#" className="text-brand-gray hover:text-brand-500 font-semibold transition-colors mb-6 inline-block">
          Contact Us
        </a>
        
        <div className="space-y-4 max-w-3xl mx-auto">
          <p className="text-xs text-brand-gray leading-relaxed">
            Our AI assistant is designed to provide information strictly based on official Indian election guidelines and principles derived from the Constitution of India.
          </p>
          <p className="text-xs text-brand-gray leading-relaxed">
            We do not generate misleading or fabricated information. All responses are aligned with publicly available government sources, election rules, and verified civic knowledge.
          </p>
          <p className="text-xs text-brand-gray leading-relaxed italic">
            Always verify details from the official Election Commission of India website (eci.gov.in) for the latest updates.
          </p>
        </div>
        
        <div className="mt-10 pt-8 border-t border-cream-100 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold text-warm-gray">
          <span>© 2026 VoteHelper AI. Non-partisan education platform.</span>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
