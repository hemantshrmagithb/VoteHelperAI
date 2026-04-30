import React, { useState } from 'react';

const HomePage = ({ onNavigate, isSeniorMode }) => {
  const [sentiments, setSentiments] = useState([
    { id: 'bjp', party: 'BJP', pos: 68, neu: 22, neg: 10, color: 'text-orange-500', bg: 'bg-orange-500' },
    { id: 'inc', party: 'INC', pos: 54, neu: 28, neg: 18, color: 'text-blue-500', bg: 'bg-blue-500' },
    { id: 'aap', party: 'AAP', pos: 61, neu: 19, neg: 20, color: 'text-cyan-600', bg: 'bg-cyan-600' },
  ]);

  const content = isSeniorMode ? {
    heroTitle: "Learn How To Vote",
    heroSub: "Easy tools to help you vote in India. We show you every step.",
    guideBtn: "Start Voting Guide",
    chatBtn: "Ask Questions",
    vibeTitle: "What People Think",
    vibeSub: "See how people feel about each party today.",
    disclaimer: "This shows news feelings and clicks. It is not a real poll."
  } : {
    heroTitle: "Understand Your Vote",
    heroSub: "Interactive tools to guide you through India's election process — step by step.",
    guideBtn: "Step-by-Step Guide",
    chatBtn: "AI Chatbot",
    vibeTitle: "Party Sentiment Vibe Check",
    vibeSub: "Real-time snapshot of public sentiment. Click \"Support\" to see how community backing influences the vibe!",
    disclaimer: "This \"Vibe Check\" is powered by simulated AI text analysis and interactive community \"Support\" interactions. Data is for demonstration purposes and does not represent official polling or election outcomes."
  };

  const handleSupport = (id) => {
    setSentiments(prev => prev.map(p => {
      if (p.id === id) {
        const newPos = Math.min(100, p.pos + 1);
        // Recalculate neutral/negative slightly to keep total 100
        const factor = (100 - newPos) / (p.neu + p.neg);
        return { 
          ...p, 
          pos: newPos,
          neu: Math.round(p.neu * factor),
          neg: Math.round(p.neg * factor)
        };
      }
      return p;
    }));
  };

  return (
    <div className="animate-fade-in-up">
      {/* Modern Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 px-4">
        {/* Decorative Bubbles */}
        {!isSeniorMode && (
          <>
            <div className="hero-bubble w-96 h-96 bg-purple-200 top-[-10%] left-[-5%]"></div>
            <div className="hero-bubble w-80 h-80 bg-orange-200 top-[20%] right-[-10%]"></div>
            <div className="hero-bubble w-72 h-72 bg-green-200 bottom-[-10%] left-[20%]"></div>
            <div className="hero-bubble w-64 h-64 bg-blue-200 bottom-[10%] right-[10%]"></div>
          </>
        )}

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-8">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest flex items-center">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
              {isSeniorMode ? "EASY VOTE HELPER" : "AI Election Assistant"}
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6 tracking-tight text-gradient-hero font-poppins">
            {content.heroTitle}
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            {content.heroSub}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button 
              onClick={() => onNavigate('simulator')}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-xl shadow-indigo-200 transition-all flex items-center space-x-2 border-none cursor-pointer group"
            >
              <span>🚀 {content.guideBtn}</span>
            </button>
            <button 
              onClick={() => onNavigate('ai-chat')}
              className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-600 rounded-2xl font-bold border border-gray-100 shadow-sm transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>💬 {content.chatBtn}</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50 p-8 md:p-12 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-1">
              <div className="text-3xl font-black text-indigo-600">950M+</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isSeniorMode ? "VOTERS" : "Eligible Voters"}</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-3xl font-black text-indigo-600">10L+</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isSeniorMode ? "VOTE PLACES" : "Polling Stations"}</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-3xl font-black text-indigo-600">543</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isSeniorMode ? "AREAS" : "Constituencies"}</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-3xl font-black text-indigo-600">28+8</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isSeniorMode ? "STATES" : "States & UTs"}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-800 mb-4 font-poppins">{content.vibeTitle}</h2>
            <p className="text-brand-gray font-medium max-w-2xl mx-auto">
              {content.vibeSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sentiments.map((p) => (
              <div key={p.id} className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center group">
                <div className="flex items-center justify-between w-full mb-8">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${p.bg} animate-pulse`}></div>
                    <span className="font-black text-xl text-gray-800 tracking-tight">{p.party}</span>
                  </div>
                  <button 
                    onClick={() => handleSupport(p.id)}
                    className="px-4 py-1.5 rounded-full bg-gray-50 hover:bg-brand-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all border border-gray-100 cursor-pointer shadow-sm active:scale-95"
                  >
                    {isSeniorMode ? "VOTE YES" : "Support"}
                  </button>
                </div>

                {/* SVG Gauge */}
                <div className="relative w-48 h-24 mb-6">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path 
                      d="M 10,45 A 40,40 0 0,1 90,45" 
                      fill="none" 
                      stroke="#f3f4f6" 
                      strokeWidth="10" 
                      strokeLinecap="round"
                    />
                    <path 
                      d="M 10,45 A 40,40 0 0,1 90,45" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="10" 
                      strokeLinecap="round"
                      strokeDasharray="125.6"
                      strokeDashoffset={125.6 * (1 - p.pos / 100)}
                      className={`${p.color} transition-all duration-700 ease-out`}
                    />
                  </svg>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                    <span className="text-3xl font-black text-gray-800">{p.pos}%</span>
                    <span className="block text-[10px] font-black text-green-500 uppercase tracking-widest mt-1">Positive Vibe</span>
                  </div>
                </div>

                <div className="w-full grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-50 rounded-2xl p-3 text-center">
                    <div className="text-sm font-black text-gray-400">{p.neu}%</div>
                    <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Neutral</div>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-3 text-center">
                    <div className="text-sm font-black text-red-400">{p.neg}%</div>
                    <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Negative</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 flex items-start space-x-4 max-w-3xl mx-auto">
            <span className="text-xl">ℹ️</span>
            <p className="text-xs text-indigo-700/70 font-medium leading-relaxed">
              <strong>Disclaimer:</strong> This "Vibe Check" is powered by simulated AI text analysis and interactive community "Support" interactions. 
              Data is for demonstration purposes and does not represent official polling or election outcomes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
