import React, { useState } from 'react';
import { Search, Info, CheckCircle2, ListChecks, Calendar, HelpCircle } from 'lucide-react';
import { indianStates, getPersonalizedGuide, checkVoterStatus } from '../data/votingGuide';

const VotingGuidePage = () => {
  const [voterSearch, setVoterSearch] = useState({ name: '', state: '' });
  const [searchResult, setSearchResult] = useState(null);
  
  const [guideForm, setGuideForm] = useState({
    age: '',
    state: '',
    isRegistered: 'no',
    isFirstTime: 'yes'
  });
  const [generatedGuide, setGeneratedGuide] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const result = checkVoterStatus(voterSearch.name, voterSearch.state);
    setSearchResult(result);
  };

  const handleGenerateGuide = (e) => {
    e.preventDefault();
    const guide = getPersonalizedGuide(guideForm);
    setGeneratedGuide(guide);
  };

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-4 font-poppins">Personalized Voting Guide</h1>
        <p className="text-lg text-brand-gray font-medium">Answer a few questions to get your customized voting checklist and tips.</p>
      </div>

      {/* Voter Status Checker */}
      <div className="bg-white rounded-3xl shadow-warm border border-cream-200 overflow-hidden mb-8 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <span className="text-xl">🗳️</span>
          <h2 className="text-xl font-bold text-gray-800 font-poppins">Check Voter Status (Simulated)</h2>
        </div>
        <p className="text-sm text-brand-gray mb-6 font-medium">Find out if your name is on the voter list.</p>
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your name"
              className="input-field"
              value={voterSearch.name}
              onChange={(e) => setVoterSearch({ ...voterSearch, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">State</label>
            <select 
              className="select-field"
              value={voterSearch.state}
              onChange={(e) => setVoterSearch({ ...voterSearch, state: e.target.value })}
            >
              <option value="">Select State</option>
              {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
            </select>
          </div>
          <button type="submit" className="md:col-span-2 py-3 bg-cream-200 hover:bg-cream-300 text-brand-700 font-black rounded-xl transition-all border-none cursor-pointer">
            Check Status
          </button>
        </form>

        {searchResult && (
          <div className={`p-6 rounded-2xl border-2 ${searchResult.found ? 'border-green-100 bg-green-50' : 'border-red-100 bg-red-50'}`}>
            <p className="font-bold text-gray-800 mb-2">{searchResult.message}</p>
            {searchResult.found && (
              <div className="text-xs space-y-1 text-brand-gray font-medium">
                <p>Constituency: {searchResult.constituency}</p>
                <p>Polling Station: {searchResult.pollingStation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Profile Form */}
        <div className="bg-white rounded-3xl shadow-warm border border-cream-200 p-8">
          <h2 className="text-xl font-bold text-gray-800 font-poppins mb-6">Tell Us About You</h2>
          <form onSubmit={handleGenerateGuide} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">Your Age</label>
              <input 
                type="number" 
                placeholder="e.g., 19"
                className="input-field"
                value={guideForm.age}
                onChange={(e) => setGuideForm({ ...guideForm, age: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">Your State / UT</label>
              <select 
                className="select-field"
                value={guideForm.state}
                onChange={(e) => setGuideForm({ ...guideForm, state: e.target.value })}
              >
                <option value="">Select your state...</option>
                {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">Are you registered to vote?</label>
              <select 
                className="select-field"
                value={guideForm.isRegistered}
                onChange={(e) => setGuideForm({ ...guideForm, isRegistered: e.target.value })}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-warm-gray uppercase tracking-widest px-1">First-time voter?</label>
              <select 
                className="select-field"
                value={guideForm.isFirstTime}
                onChange={(e) => setGuideForm({ ...guideForm, isFirstTime: e.target.value })}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <button type="submit" className="btn-primary w-full py-4 text-lg font-black">
              Get My Guide
            </button>
          </form>
        </div>

        {/* Results / Checklist */}
        <div className="space-y-6">
          {!generatedGuide ? (
            <div className="bg-cream-100/50 border-2 border-dashed border-cream-200 rounded-3xl p-12 text-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <ListChecks className="text-cream-300" size={32} />
              </div>
              <p className="text-warm-gray font-bold">Fill the form to see your guide.</p>
            </div>
          ) : (
            <div className="animate-fade-in-up space-y-6">
              <div className="bg-white rounded-3xl shadow-warm border border-cream-200 p-8">
                <h3 className="text-lg font-black text-gray-800 mb-6 font-poppins flex items-center">
                  <CheckCircle2 className="text-green-500 mr-2" size={20} />
                  Your Checklist
                </h3>
                <ul className="space-y-4">
                  {generatedGuide.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm font-medium text-brand-gray leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-300 mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-50 rounded-3xl shadow-warm border border-brand-100 p-8">
                <h3 className="text-lg font-black text-brand-800 mb-6 font-poppins flex items-center">
                  <Info className="text-brand-500 mr-2" size={20} />
                  Important Tips
                </h3>
                <ul className="space-y-4">
                  {generatedGuide.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start text-sm font-medium text-brand-700 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 mr-3 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VotingGuidePage;
