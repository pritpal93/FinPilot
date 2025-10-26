import React from 'react';

interface RiskIndicatorProps {
  riskLevel: 'Low' | 'Medium' | 'High';
}

const RiskIndicator: React.FC<RiskIndicatorProps> = ({ riskLevel }) => {
  const levelMap = {
    Low: { activeBars: 1, color: 'bg-lime-400' },
    Medium: { activeBars: 2, color: 'bg-amber-400' },
    High: { activeBars: 3, color: 'bg-pink-400' },
  };

  const { activeBars, color } = levelMap[riskLevel];

  return (
    <div className="flex items-end gap-0.5 h-4 flex-shrink-0" aria-label={`Risk Level: ${riskLevel}`}>
      <span className={`w-1.5 h-1/3 rounded-sm transition-colors ${activeBars >= 1 ? color : 'bg-gray-600'}`}></span>
      <span className={`w-1.5 h-2/3 rounded-sm transition-colors ${activeBars >= 2 ? color : 'bg-gray-600'}`}></span>
      <span className={`w-1.5 h-full rounded-sm transition-colors ${activeBars >= 3 ? color : 'bg-gray-600'}`}></span>
    </div>
  );
};

export default RiskIndicator;
