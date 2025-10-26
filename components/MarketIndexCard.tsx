import React from 'react';
import type { MarketIndex } from '../types';

interface MarketIndexCardProps {
  index: MarketIndex;
}

const MarketIndexCard: React.FC<MarketIndexCardProps> = ({ index }) => {
  const isPositive = index.change >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';
  
  return (
    <div className="relative glass-pane p-4 transition-all duration-300 hover:border-teal-400/30 group overflow-hidden transform hover:-translate-y-1">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0,rgba(45,212,191,0.2)_0,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-white truncate">{index.name}</h3>
              {index.status === 'open' && (
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400 font-mono bg-gray-700/50 px-2 py-0.5 rounded">{index.region}</span>
          </div>
          <p className="text-2xl font-semibold text-white mb-1">
            {index.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className={`flex items-baseline gap-2 text-sm ${changeColor}`}>
            <span className="font-semibold">
              {isPositive ? '+' : ''}{index.change.toFixed(2)}
            </span>
            <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${bgColor}`}>
              {isPositive ? '▲' : '▼'} {isPositive ? '+' : ''}{index.percentChange.toFixed(2)}%
            </span>
          </div>
      </div>
    </div>
  );
};

export default MarketIndexCard;