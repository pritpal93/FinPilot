import React, { useState, useEffect } from 'react';
import type { UserData, AdviceResponse } from './types';
import { getFinancialAdvice } from './services/geminiService';
import AdvisorForm from './components/AdvisorForm';
import ResultsDisplay from './components/ResultsDisplay';
import LearnSection from './components/LearnSection';
import CalculatorsSection from './components/CalculatorsSection';
import TrendsSection from './components/TrendsSection';
import InsightsFeed from './components/InsightsFeed';
import MarketOverview from './components/MarketOverview';
import Logo from './components/Logo';
import ChatbotFab from './components/ChatbotFab';
import Chatbot from './components/Chatbot';
import { useAuth } from './contexts/AuthContext';
import LoginPage from './components/LoginPage';

type Section = 'markets' | 'guide' | 'calculators' | 'trends' | 'insights';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [advice, setAdvice] = useState<AdviceResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<Section | null>(null);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
        try {
            const savedAdviceString = localStorage.getItem('savedAdvice');
            if (savedAdviceString) {
                const savedAdvice = JSON.parse(savedAdviceString) as AdviceResponse;
                setAdvice(savedAdvice);
            }
        } catch (e) {
            console.error("Failed to parse saved advice from localStorage", e);
            localStorage.removeItem('savedAdvice');
        }
    }
  }, [isAuthenticated]);

  const handleFormSubmit = async (userData: UserData) => {
    setIsLoading(true);
    setAdvice(null);
    setError(null);
    try {
      const result = await getFinancialAdvice(userData);
      setAdvice(result);
      localStorage.setItem('savedAdvice', JSON.stringify(result));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSection = (section: Section) => {
    setActiveSection(prev => (prev === section ? null : section));
  };

  const NavButton: React.FC<{ section: Section; text: string; icon: React.ReactNode }> = ({ section, text, icon }) => {
    const isActive = activeSection === section;

    const colorConfig = {
      markets: {
        active: 'text-teal-300',
        bg: 'bg-teal-400/20',
        ring: 'focus-visible:ring-teal-400',
        shadow: 'shadow-[inset_0_0_10px_rgba(45,212,191,0.4)]',
      },
      insights: {
        active: 'text-cyan-300',
        bg: 'bg-cyan-400/20',
        ring: 'focus-visible:ring-cyan-400',
        shadow: 'shadow-[inset_0_0_10px_rgba(34,211,238,0.4)]',
      },
      trends: {
        active: 'text-violet-300',
        bg: 'bg-violet-400/20',
        ring: 'focus-visible:ring-violet-400',
        shadow: 'shadow-[inset_0_0_10px_rgba(167,139,250,0.4)]',
      },
      calculators: {
        active: 'text-amber-300',
        bg: 'bg-amber-400/20',
        ring: 'focus-visible:ring-amber-400',
        shadow: 'shadow-[inset_0_0_10px_rgba(251,191,36,0.4)]',
      },
      guide: {
        active: 'text-pink-300',
        bg: 'bg-pink-400/20',
        ring: 'focus-visible:ring-pink-400',
        shadow: 'shadow-[inset_0_0_10px_rgba(244,114,182,0.4)]',
      },
    };

    const currentColors = colorConfig[section];

    return (
      <button
        onClick={() => toggleSection(section)}
        className={`relative flex items-center gap-3 px-6 py-4 rounded-full text-lg font-semibold transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-opacity-75 ${
          isActive
            ? `${currentColors.active} ${currentColors.ring}`
            : 'text-gray-400 hover:text-white focus-visible:ring-gray-400'
        }`}
      >
        {isActive && (
          <div
            className={`absolute inset-0 rounded-full ${currentColors.bg} ${currentColors.shadow}`}
          ></div>
        )}
        <span className="relative z-10">{icon}</span>
        <span className="relative z-10">{text}</span>
      </button>
    );
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen text-gray-200 p-4 sm:p-6 lg:p-8 relative z-10">
      <div className="max-w-screen-2xl mx-auto">
        <header className="relative text-center mb-12 animate-fadeInContent" style={{animationDelay: '100ms'}}>
           <div className="absolute top-0 right-0">
            <button
              onClick={logout}
              className="flex items-center gap-2 py-2 px-4 bg-gray-700/50 border border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-300 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-red-500 transition-all duration-300"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" /></svg>
              Logout
            </button>
          </div>
          <div className="flex justify-center items-center gap-4">
            <Logo className="w-12 h-12 sm:w-14 sm:h-14" />
            <h1 className="font-heading text-6xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-300 to-violet-400 tracking-tight">
              FinPilot
            </h1>
          </div>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Your personal AI guide to smart investing, simplified.
          </p>
        </header>

        <nav className="mb-10 p-2 glass-pane flex flex-wrap justify-center gap-2 animate-fadeInContent" style={{animationDelay: '200ms'}}>
          <NavButton section="markets" text="Markets" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M2 11h16v2H2z"/><path d="M11 2v16h2V2z"/><path d="M4 6h3v12H4z"/><path d="M14 10h3v8h-3z"/></svg>} />
          <NavButton section="insights" text="AI Insights" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.5 9.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v5a.5.5 0 01-1 0V10H6a.5.5 0 01-.5-.5zm3 .5a.5.5 0 000-1h3a.5.5 0 000 1h-3z" clipRule="evenodd" /></svg>} />
          <NavButton section="trends" text="Trends" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 11.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L12 12.586l3.293-3.293A1 1 0 0116 9h-4z" clipRule="evenodd" /></svg>} />
          <NavButton section="calculators" text="Calculators" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zM6 7a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7zm-1 4a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" /></svg>} />
          <NavButton section="guide" text="Guide" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 0114.5 16c1.255 0 2.443-.29 3.5-.804v-10A7.968 7.968 0 0014.5 4z" /></svg>} />
        </nav>

        <div className="transition-all duration-500">
          {activeSection === 'markets' && <MarketOverview />}
          {activeSection === 'insights' && <InsightsFeed />}
          {activeSection === 'trends' && <TrendsSection />}
          {activeSection === 'calculators' && <CalculatorsSection />}
          {activeSection === 'guide' && <LearnSection />}
        </div>

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
          <div className="lg:col-span-2 animate-fadeInContent" style={{animationDelay: '300ms'}}>
             <AdvisorForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-3 animate-fadeInContent" style={{animationDelay: '400ms'}}>
            <ResultsDisplay isLoading={isLoading} advice={advice} error={error} />
          </div>
        </main>
      </div>
      <ChatbotFab onClick={() => setIsChatOpen(true)} />
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;