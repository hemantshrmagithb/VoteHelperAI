import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SimulatorPage from './pages/SimulatorPage';
import VotingGuidePage from './pages/VotingGuidePage';
import MythBusterPage from './pages/MythBusterPage';
import AIChatPage from './pages/AIChatPage';
import AboutPage from './pages/AboutPage';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    apiKey: '',
    seniorMode: false
  });

  // Handle hash-based routing manually
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'simulator', 'voting-guide', 'myth-buster', 'ai-chat', 'about'].includes(hash)) {
        setActivePage(hash);
      } else {
        setActivePage('home');
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (pageId) => {
    window.location.hash = pageId;
    setActivePage(pageId);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    const pageProps = { isSeniorMode: settings.seniorMode };
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} {...pageProps} />;
      case 'simulator':
        return <SimulatorPage {...pageProps} />;
      case 'voting-guide':
        return <VotingGuidePage {...pageProps} />;
      case 'myth-buster':
        return <MythBusterPage {...pageProps} />;
      case 'ai-chat':
        return <AIChatPage {...pageProps} />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={navigateTo} {...pageProps} />;
    }
  };

  return (
    <div className={`min-h-screen bg-white flex flex-col font-inter ${settings.seniorMode ? 'senior-mode' : ''}`}>
      <Navbar activePage={activePage} onNavigate={navigateTo} onOpenSettings={() => setShowSettings(true)} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
            <div className="p-8">
              <h2 className="text-2xl font-black text-brand-800 mb-8 font-poppins">Settings</h2>
              
              <div className="space-y-8">
                {/* AI Integration */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">AI Integration (Gemini)</h3>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${settings.apiKey ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {settings.apiKey ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                  <p className="text-xs text-brand-gray font-medium leading-relaxed">
                    Add your Google Gemini API key to enable AI-powered chat and myth verification. Without it, the app uses pre-loaded offline responses.
                  </p>
                  <input 
                    type="password" 
                    placeholder="Enter API Key"
                    className="input-field"
                    value={settings.apiKey}
                    onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
                  />
                </div>

                {/* Accessibility */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-800">Accessibility</h3>
                  <p className="text-xs text-brand-gray font-medium leading-relaxed">
                    Enhances readability by increasing text size and contrast.
                  </p>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-cream-200 text-brand-500 focus:ring-brand-500"
                      checked={settings.seniorMode}
                      onChange={(e) => setSettings({ ...settings, seniorMode: e.target.checked })}
                    />
                    <span className="text-sm font-bold text-gray-700 group-hover:text-brand-600 transition-colors">
                      Senior Mode (Large Text & High Contrast)
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-10">
                <button 
                  onClick={() => setShowSettings(false)}
                  className="flex-1 py-3 px-6 rounded-xl border-2 border-cream-200 font-black text-brand-gray hover:bg-cream-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="flex-1 btn-primary py-3 px-6 font-black"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
