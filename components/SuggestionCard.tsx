import React from 'react';
import type { InvestmentSuggestion } from '../types';

interface SuggestionCardProps {
  suggestion: InvestmentSuggestion;
  isHighlighted: boolean;
  onHover: (index: number | null) => void;
  index: number;
}

const RiskBadge: React.FC<{ riskLevel: 'Low' | 'Medium' | 'High' }> = ({ riskLevel }) => {
  const riskStyles = {
    Low: 'bg-lime-400/10 text-lime-300 ring-lime-400/30',
    Medium: 'bg-amber-400/10 text-amber-300 ring-amber-400/30',
    High: 'bg-pink-400/10 text-pink-300 ring-pink-400/30',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ring-1 ring-inset ${riskStyles[riskLevel]}`}>
      {riskLevel} Risk
    </span>
  );
};

const COLORS = ['#2DD4BF', '#FBBF24', '#5EEAD4', '#FCD34D']; // Teals and Golds

const SuggestionCard: React.FC<SuggestionCardProps> = ({ suggestion, isHighlighted, onHover, index }) => {
  const highlightClass = isHighlighted ? 'card-glow-highlight' : 'card-glow-hover';

  return (
    <div 
      className={`glass-pane p-6 flex flex-col h-full transform hover:-translate-y-1.5 transition-all duration-300 ${highlightClass}`}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
                 <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                 <p className="text-sm font-semibold uppercase tracking-wider text-teal-400">{suggestion.type}</p>
            </div>
            <h3 className="font-heading text-2xl font-bold text-white">{suggestion.name}</h3>
          </div>
          <RiskBadge riskLevel={suggestion.riskLevel} />
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          {suggestion.description}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-700/80">
        <p className="text-sm font-medium text-gray-300">
          Recommended Allocation: 
          <span className="text-2xl font-bold text-white ml-2">
            {suggestion.allocationPercentage}%
          </span>
        </p>
      </div>
    </div>
  );
};

export default SuggestionCard;