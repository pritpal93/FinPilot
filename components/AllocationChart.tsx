import React from 'react';
import type { InvestmentSuggestion } from '../types';

interface AllocationChartProps {
  suggestions: InvestmentSuggestion[];
  onSegmentHover: (index: number | null) => void;
  hoveredIndex: number | null;
}

const COLORS = ['#2DD4BF', '#FBBF24', '#5EEAD4', '#FCD34D']; // Teals and Golds

const AllocationChart: React.FC<AllocationChartProps> = ({ suggestions, onSegmentHover, hoveredIndex }) => {
  const viewBox = 100;
  const radius = 35;
  let accumulatedPercentage = 0;

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent) * radius;
    const y = Math.sin(2 * Math.PI * percent) * radius;
    return [x, y];
  };

  const segments = suggestions.map((suggestion, index) => {
    const startAngle = accumulatedPercentage;
    const endAngle = accumulatedPercentage + (suggestion.allocationPercentage / 100);
    const [startX, startY] = getCoordinatesForPercent(startAngle);
    const [endX, endY] = getCoordinatesForPercent(endAngle);
    const largeArcFlag = (suggestion.allocationPercentage / 100) > 0.5 ? 1 : 0;

    const pathData = [
      `M ${startX} ${startY}`, // Move
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`, // Arc
    ].join(' ');

    accumulatedPercentage = endAngle;

    return {
      pathData,
      color: COLORS[index % COLORS.length],
    };
  });

  const activeSuggestion = hoveredIndex !== null ? suggestions[hoveredIndex] : null;

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <svg width="100%" height="100%" viewBox={`-${viewBox / 2} -${viewBox / 2} ${viewBox} ${viewBox}`} className="transform -rotate-90">
        <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        {segments.map((segment, index) => (
          <path
            key={index}
            d={segment.pathData}
            fill="none"
            stroke={segment.color}
            strokeWidth={12}
            strokeLinecap="round"
            className="transition-all duration-300 origin-center"
            style={{
              transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
              opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.2,
              filter: hoveredIndex === index ? 'url(#glow)' : 'none',
            }}
            onMouseEnter={() => onSegmentHover(index)}
            onMouseLeave={() => onSegmentHover(null)}
          />
        ))}
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center p-4 pointer-events-none">
        {activeSuggestion ? (
          <>
            <div className="text-4xl font-bold text-white transition-all duration-200">{activeSuggestion.allocationPercentage}%</div>
            <div className="text-sm text-gray-300 max-w-[150px] leading-tight transition-all duration-200">{activeSuggestion.name}</div>
          </>
        ) : (
          <>
            <div className="font-heading text-3xl font-bold text-white">Portfolio</div>
             <div className="text-sm text-gray-300">Hover for details</div>
          </>
        )}
      </div>
    </div>
  );
};

export default AllocationChart;
