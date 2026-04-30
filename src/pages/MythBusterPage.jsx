import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, ShieldCheck, X, Volume2, Square } from 'lucide-react';
import { myths, mythCategories } from '../data/myths';

const MythBusterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const filteredMyths = myths.filter(myth => {
    const matchesSearch = myth.claim.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || myth.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleListen = (myth) => {
    if (speakingId === myth.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const textToSpeak = `Myth: ${myth.claim}. Reality: ${myth.fact}. Did you know? ${myth.didYouKnow}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    
    setSpeakingId(myth.id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-4 font-poppins">Myth Buster</h1>
        <p className="text-lg text-brand-gray font-medium">Fight election misinformation with verified facts. Check claims instantly.</p>
      </div>

      {/* Claim Search */}
      <div className="bg-white rounded-[2rem] shadow-warm border border-cream-200 p-8 mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <Search className="text-warm-gray" size={20} />
          <h2 className="text-xl font-bold text-gray-800 font-poppins">Check Any Claim</h2>
        </div>
        <p className="text-sm text-brand-gray mb-6 font-medium">Heard something about elections? Paste it here to verify.</p>
        
        <div className="flex flex-col md:flex-row gap-3">
          <input 
            type="text" 
            placeholder="e.g., EVMs can be hacked using Bluetooth..."
            className="input-field flex-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn-primary py-3 px-8 font-black">
            Verify
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {mythCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border-none cursor-pointer ${
              activeCategory === cat 
                ? 'bg-brand-900 text-white' 
                : 'bg-white text-brand-gray hover:bg-cream-100 shadow-sm'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Myths List */}
      <div className="space-y-4">
        {filteredMyths.map((myth) => (
          <div 
            key={myth.id} 
            className="bg-white rounded-2xl shadow-sm border border-cream-200 overflow-hidden transition-all hover:border-brand-200"
          >
            <button 
              onClick={() => toggleExpand(myth.id)}
              className="w-full text-left p-6 flex items-start justify-between bg-transparent border-none cursor-pointer"
            >
              <div className="flex-1 pr-4">
                <div className="flex items-center space-x-3 mb-3">
                  <span className={myth.riskLevel === 'high' ? 'badge-high' : 'badge-medium'}>
                    {myth.riskLevel} risk
                  </span>
                  <span className="text-[10px] font-bold text-warm-gray uppercase tracking-[0.1em]">{myth.category}</span>
                </div>
                <h3 className="text-lg font-black text-gray-800 font-poppins leading-snug">{myth.claim}</h3>
              </div>
              <div className="text-warm-gray pt-1">
                {expandedId === myth.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </button>

            {expandedId === myth.id && (
              <div className="px-6 pb-8 animate-slide-down">
                <div className="pt-6 border-t border-cream-100 space-y-4">
                  {/* Myth Box */}
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <X className="text-red-500" size={20} />
                      <h4 className="font-black text-red-700 text-sm uppercase tracking-widest">Myth</h4>
                    </div>
                    <p className="text-red-900 font-medium leading-relaxed">{myth.claim}</p>
                  </div>

                  {/* Reality Box */}
                  <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <CheckCircle2 className="text-green-500" size={20} />
                      <h4 className="font-black text-green-700 text-sm uppercase tracking-widest">Reality</h4>
                    </div>
                    <p className="text-green-900 font-medium leading-relaxed">{myth.fact}</p>
                  </div>

                  {/* Did You Know Box */}
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-blue-500">💡</span>
                      <h4 className="font-black text-blue-700 text-sm uppercase tracking-widest">Did You Know?</h4>
                    </div>
                    <p className="text-blue-900 font-medium leading-relaxed text-sm italic">{myth.didYouKnow}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest block">Sources</span>
                      <p className="text-[10px] font-black text-gray-700">{myth.source}</p>
                    </div>
                    <button 
                      onClick={() => handleListen(myth)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold transition-all border-none cursor-pointer ${
                        speakingId === myth.id 
                          ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                          : 'bg-cream-100 text-brand-700 hover:bg-cream-200'
                      }`}
                    >
                      {speakingId === myth.id ? (
                        <>
                          <Square size={14} fill="currentColor" />
                          <span>Stop Listening</span>
                        </>
                      ) : (
                        <>
                          <Volume2 size={14} />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredMyths.length === 0 && (
          <div className="text-center py-12 bg-cream-50 rounded-3xl border-2 border-dashed border-cream-200">
            <AlertTriangle className="text-cream-300 mx-auto mb-4" size={48} />
            <p className="text-warm-gray font-bold">No myths found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MythBusterPage;
