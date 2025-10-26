import React, { useState, useEffect, useMemo } from 'react';
import { initialMarketData, simulateMarketUpdate } from '../data/marketData';
import type { MarketIndex } from '../types';
import MarketIndexCard from './MarketIndexCard';
import MarketShareChart from './MarketShareChart';

const MarketOverview: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketIndex[]>(initialMarketData);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMarketData(prevData => simulateMarketUpdate(prevData));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(intervalId);
  }, []);

  const filteredData = useMemo(() => {
    if (activeFilter === 'All') {
      return marketData;
    }
    if (activeFilter === 'Stocks & Indices') {
      return marketData.filter(item => item.category === 'Index');
    }
    if (activeFilter === 'Commodities') {
      return marketData.filter(item => item.category === 'Commodity');
    }
    if (activeFilter === 'Crypto') {
      return marketData.filter(item => item.category === 'Crypto');
    }
    return marketData;
  }, [marketData, activeFilter]);

  const filters = ['All', 'Stocks & Indices', 'Commodities', 'Crypto'];

  return (
    <div className="my-8 glass-pane p-6 animate-fadeInContent">
      <h2 className="font-heading text-4xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Global Market Overview</h2>
      
      {/* New Section: Market Share */}
      <div className="mb-10 border-b border-gray-700/50 pb-10">
        <h3 className="font-heading text-2xl font-semibold text-white mb-4 text-center">Market Capitalization by Country</h3>
        <MarketShareChart />
      </div>

      {/* Existing Section: Indices */}
      <div>
        <h3 className="font-heading text-2xl font-semibold text-white mb-4 text-center">Major Assets & Indices</h3>
        
        <div className="flex justify-center mb-6">
            <div className="flex p-1 bg-gray-900/60 border border-gray-700 rounded-xl">
            {filters.map(filter => (
                <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-300 focus:outline-none ${
                    activeFilter === filter
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
                >
                <span className="relative z-10">{filter}</span>
                {activeFilter === filter && (
                    <div className="absolute inset-0 bg-teal-400/20 rounded-lg"></div>
                )}
                </button>
            ))}
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredData.map(index => (
            <MarketIndexCard key={index.ticker} index={index} />
          ))}
        </div>
        <p className="text-center text-xs text-gray-500 mt-6">
          Market data is simulated for illustrative purposes. Updates every 3 seconds.
        </p>
      </div>
    </div>
  );
};

export default MarketOverview;