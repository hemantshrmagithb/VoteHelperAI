import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { scenarios } from '../data/scenarios';
import simulatorHeroImg from '../assets/simulator-hero.png';

const SimulatorPage = () => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswer, setUserAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [voterPoints, setVoterPoints] = useState(0);


  const startScenario = (scenario) => {
    setSelectedScenario(scenario);
    setCurrentStep(0);
    setUserAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswer = (index) => {
    setUserAnswer(index);
    setShowExplanation(true);
  };

  const nextStep = () => {
    if (currentStep < selectedScenario.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setUserAnswer(null);
      setShowExplanation(false);
    } else {
      if (!completedScenarios.includes(selectedScenario.id)) {
        setCompletedScenarios([...completedScenarios, selectedScenario.id]);
        setVoterPoints(prev => prev + 100);
      }
      setSelectedScenario(null);
    }
  };


  if (selectedScenario) {
    const step = selectedScenario.steps[currentStep];
    const progress = ((currentStep + 1) / selectedScenario.steps.length) * 100;

    return (
      <div className="py-12 px-4 max-w-4xl mx-auto animate-fade-in-up">
        <button 
          onClick={() => setSelectedScenario(null)}
          className="flex items-center space-x-2 text-brand-gray hover:text-brand-500 font-bold mb-8 bg-transparent border-none cursor-pointer"
        >
          <ArrowLeft size={18} />
          <span>Back to Scenarios</span>
        </button>

        <div className="bg-white rounded-3xl shadow-warm border border-cream-200 overflow-hidden">
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-cream-100">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full brown-gradient"
            />
          </div>

          <div className="p-8 md:p-12">
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-black uppercase tracking-widest text-brand-500">
                STEP {currentStep + 1} OF {selectedScenario.steps.length}
              </span>
              <span className="badge-intermediate px-3 py-1">{selectedScenario.difficulty}</span>
            </div>

            <h2 className="text-3xl font-black text-gray-800 mb-6 font-poppins">{step.title}</h2>
            <p className="text-lg text-brand-gray mb-10 leading-relaxed">{step.content}</p>

            <div className="bg-cream-50 rounded-2xl p-8 border border-cream-200">
              <h3 className="font-bold text-gray-800 mb-6">QUIZ: {step.question}</h3>
              <div className="space-y-3">
                {step.options.map((option, idx) => (
                  <button
                    key={idx}
                    disabled={userAnswer !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left p-4 rounded-xl border-2 font-bold transition-all ${
                      userAnswer === idx
                        ? idx === step.correctIndex
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-red-500 bg-red-50 text-red-700'
                        : userAnswer !== null && idx === step.correctIndex
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-cream-200 bg-white hover:border-brand-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {userAnswer !== null && idx === step.correctIndex && <CheckCircle2 size={18} />}
                      {userAnswer === idx && idx !== step.correctIndex && <AlertCircle size={18} />}
                    </div>
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 pt-6 border-t border-cream-200"
                  >
                    <p className={`font-bold mb-4 ${userAnswer === step.correctIndex ? 'text-green-600' : 'text-red-600'}`}>
                      {userAnswer === step.correctIndex ? 'Correct!' : 'Incorrect.'}
                    </p>
                    <p className="text-sm text-brand-gray mb-6 leading-relaxed">{step.explanation}</p>
                    <button onClick={nextStep} className="btn-primary flex items-center space-x-2">
                      <span>{currentStep === selectedScenario.steps.length - 1 ? 'Finish Scenario' : 'Next Step'}</span>
                      <ChevronRight size={18} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto animate-fade-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-[2.5rem] shadow-warm overflow-hidden border border-cream-200 p-8 md:p-12 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center space-x-3 mb-4 justify-center md:justify-start">
                  <Sparkles className="text-brand-500 w-6 h-6" />
                  <span className="font-poppins font-bold text-gray-800">VoteHelper AI</span>
                </div>
                <h1 className="text-4xl font-black text-gray-800 mb-6 font-poppins leading-tight">Election Simulator</h1>
                <p className="text-lg text-brand-gray mb-8 leading-relaxed">
                  Experience real election scenarios step-by-step. Make choices, learn from feedback, and become a confident voter.
                </p>
              </div>
              <div className="flex-1 w-full max-w-sm rounded-2xl overflow-hidden shadow-md">
                <img src={simulatorHeroImg} alt="Voters in line" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {scenarios.map((scenario) => (
              <div key={scenario.id} className={`card p-6 flex flex-col h-full relative ${completedScenarios.includes(scenario.id) ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}>
                {completedScenarios.includes(scenario.id) && (
                  <div className="absolute top-4 right-4 text-green-500">
                    <CheckCircle2 size={24} />
                  </div>
                )}
                <div className="text-3xl mb-4">{scenario.emoji}</div>
                <h3 className="text-lg font-black text-gray-800 mb-2 font-poppins">{scenario.title}</h3>
                <p className="text-xs text-brand-gray mb-6 flex-1 font-medium">{scenario.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                    scenario.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    scenario.difficulty === 'Intermediate' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {scenario.difficulty}
                  </span>
                  <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest">{scenario.stepCount} STEPS</span>
                </div>
                <button 
                  onClick={() => startScenario(scenario)}
                  className="mt-6 w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all border-none cursor-pointer text-xs"
                >
                  {completedScenarios.includes(scenario.id) ? 'Revisit Journey' : 'Begin Journey'}
                </button>
              </div>
            ))}
          </div>

        </div>

        {/* Sidebar Checklist & Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-sm">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-100">
                <Sparkles className="text-brand-500 w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-gray-800 font-poppins">Informed Voter</h3>
              <div className="text-3xl font-black text-brand-500 mt-1">{voterPoints}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Points Earned</div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Milestones</h4>
              {scenarios.map((scenario) => (
                <div key={scenario.id} className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${completedScenarios.includes(scenario.id) ? 'bg-green-100 text-green-600' : 'bg-gray-50 text-gray-300'}`}>
                    <CheckCircle2 size={14} />
                  </div>
                  <span className={`text-xs font-bold ${completedScenarios.includes(scenario.id) ? 'text-gray-800' : 'text-gray-400'}`}>
                    {scenario.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SimulatorPage;
