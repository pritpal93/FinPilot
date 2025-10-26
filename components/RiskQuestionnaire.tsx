import React, { useState } from 'react';
import { questionnaireData, getRiskProfile } from '../data/questionnaireData';
import type { Question } from '../types';

interface RiskQuestionnaireProps {
  onComplete: (riskLevel: 'Low' | 'Medium' | 'High') => void;
  onClose: () => void;
}

const RiskQuestionnaire: React.FC<RiskQuestionnaireProps> = ({ onComplete, onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const progress = ((currentQuestionIndex) / questionnaireData.length) * 100;
  const currentQuestion: Question = questionnaireData[currentQuestionIndex];

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = score;
    setAnswers(newAnswers);

    if (currentQuestionIndex < questionnaireData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Last question, calculate score
      const totalScore = newAnswers.reduce((sum, s) => sum + s, 0);
      const { level } = getRiskProfile(totalScore);
      onComplete(level);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-pane w-full max-w-lg flex flex-col transform transition-all duration-300 ease-in-out animate-fadeInContent" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b border-gray-700/50">
          <h3 className="text-lg font-semibold text-white">Risk Profile Assessment</h3>
        </header>

        <main className="p-6">
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Question {currentQuestionIndex + 1} of {questionnaireData.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-teal-400 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          
          <p className="text-gray-200 text-lg mb-6 min-h-[60px]">{currentQuestion.text}</p>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.score)}
                className="w-full text-left p-4 bg-gray-900/40 hover:bg-teal-500/30 border border-gray-700 hover:border-teal-400 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                {option.text}
              </button>
            ))}
          </div>
        </main>
        
        <footer className="p-4 flex justify-between items-center border-t border-gray-700/50">
          <button 
            onClick={handleBack}
            disabled={currentQuestionIndex === 0}
            className="px-4 py-2 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
};

export default RiskQuestionnaire;
