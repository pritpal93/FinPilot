import React, { useState } from 'react';
import type { AdviceResponse } from '../types';
import SuggestionCard from './SuggestionCard';
import AllocationChart from './AllocationChart';

interface ResultsDisplayProps {
  isLoading: boolean;
  advice: AdviceResponse | null;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-8 glass-pane h-full">
    <svg className="animate-spin h-10 w-10 text-teal-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-lg font-medium text-gray-200">Crafting your investment strategy...</p>
    <p className="text-sm text-gray-400">This may take a few moments.</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-900/30 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl backdrop-blur-sm" role="alert">
    <strong className="font-bold">Oops! Something went wrong.</strong>
    <span className="block sm:inline mt-1 text-red-400">{message}</span>
  </div>
);

const WelcomeMessage: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 glass-pane h-full text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-teal-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h2 className="font-heading text-3xl font-bold text-white mb-2">Welcome to FinPilot</h2>
        <p className="max-w-md text-gray-300">
            Tell us about your financial goals and risk tolerance by filling out the profile form. Our AI will then generate a personalized investment strategy just for you.
        </p>
    </div>
);


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, advice, error }) => {
  const [saveButtonText, setSaveButtonText] = useState('Save Advice');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const handleSaveAdvice = () => {
    if (!advice) return;
    try {
      localStorage.setItem('savedAdvice', JSON.stringify(advice));
      setSaveButtonText('Saved!');
    } catch (e) {
      console.error("Failed to save advice to localStorage", e);
      setSaveButtonText('Error!');
    } finally {
      setTimeout(() => setSaveButtonText('Save Advice'), 2000);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  if (!advice) {
    return <WelcomeMessage />;
  }

  return (
    <div className="space-y-6">
      <div className="glass-pane p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-2">
          <h2 className="font-heading text-4xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Your Personalized Strategy</h2>
          <button
            onClick={handleSaveAdvice}
            className="py-2 px-4 bg-gray-700/50 border border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 transition-all duration-300 self-start sm:self-center"
            >
            {saveButtonText}
          </button>
        </div>
        <p className="text-gray-300 max-w-3xl">{advice.summary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2 glass-pane p-6 sticky top-8">
            <h3 className="font-heading text-2xl font-semibold text-white mb-4 text-center">Portfolio Allocation</h3>
            <div className="h-64 md:h-80">
                <AllocationChart
                    suggestions={advice.suggestions}
                    hoveredIndex={hoveredIndex}
                    onSegmentHover={setHoveredIndex}
                />
            </div>
        </div>
        
        <div className="lg:col-span-3 space-y-6">
            {advice.suggestions.map((suggestion, index) => (
            <SuggestionCard 
                key={index} 
                suggestion={suggestion} 
                isHighlighted={hoveredIndex === index}
                onHover={setHoveredIndex}
                index={index}
            />
            ))}
        </div>
      </div>
      
      <div className="glass-pane p-4 mt-2">
        <p className="text-xs text-gray-400 italic"><span className="font-semibold text-gray-300">Disclaimer:</span> {advice.disclaimer}</p>
      </div>
    </div>
  );
};

export default ResultsDisplay;