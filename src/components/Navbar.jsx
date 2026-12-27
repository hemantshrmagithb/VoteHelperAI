import React, { useState } from 'react';
import { Home, Play, BookOpen, Shield, MessageSquare, Info, Settings, Menu, X, Sparkles } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'simulator', label: 'Simulator', icon: Play },
  { id: 'voting-guide', label: 'Voting Guide', icon: BookOpen },
  { id: 'myth-buster', label: 'Myth Buster', icon: Shield },
  { id: 'ai-chat', label: 'AI Chat', icon: MessageSquare },
  { id: 'about', label: 'About', icon: Info },
];

const Navbar = ({ activePage, onNavigate, onOpenSettings }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass-warm shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center space-x-2 cursor-pointer bg-transparent border-none"
          >
            <Sparkles className="text-brand-500 w-6 h-6 animate-pulse" />
            <span className="font-poppins font-black text-xl tracking-tight text-brand-800">
              VoteHelper <span className="text-brand-500">AI</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`nav-pill ${isActive ? 'active' : ''}`}
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Settings + Mobile toggle */}
          <div className="flex items-center space-x-2">
            <button 
              onClick={onOpenSettings}
              className="p-2 text-warm-gray hover:text-brand-500 transition-colors bg-transparent border-none cursor-pointer"
            >
              <Settings size={20} />
            </button>
            <button
              className="md:hidden p-2 text-gray-700 bg-transparent border-none cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cream-200 bg-white px-4 py-3 space-y-1 animate-slide-down">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all border-none cursor-pointer ${
                  isActive 
                    ? 'bg-gray-800 text-white' 
                    : 'bg-transparent text-gray-600 hover:bg-cream-100'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
