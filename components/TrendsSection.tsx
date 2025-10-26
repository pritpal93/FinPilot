import React, { useState } from 'react';
import TrendAnalysis from './TrendAnalysis';
import { 
    usInflationData, 
    eurozoneInflationData, 
    ukInflationData, 
    japanInflationData, 
    chinaInflationData, 
    indiaInflationData 
} from '../data/economicData';

const trends = [
  { 
    name: 'US Inflation', 
    topic: 'U.S. Inflation Rate',
    data: usInflationData,
    color: '#2DD4BF' // teal-400
  },
  { 
    name: 'Eurozone',
    topic: 'Eurozone Inflation Rate',
    data: eurozoneInflationData,
    color: '#A78BFA' // violet-400
  },
  { 
    name: 'United Kingdom',
    topic: 'U.K. Inflation Rate',
    data: ukInflationData,
    color: '#F472B6' // pink-400
  },
  { 
    name: 'Japan',
    topic: 'Japan Inflation Rate',
    data: japanInflationData,
    color: '#60A5FA' // blue-400
  },
  { 
    name: 'China',
    topic: 'China Inflation Rate',
    data: chinaInflationData,
    color: '#FB923C' // orange-400
  },
  { 
    name: 'India',
    topic: 'India Inflation Rate',
    data: indiaInflationData,
    color: '#FBBF24' // amber-400
  },
];

const TrendsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(trends[0].name);

  const activeTrend = trends.find(t => t.name === activeTab);

  return (
    <div className="my-8 glass-pane p-6 animate-fadeInContent">
      <h2 className="font-heading text-4xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Global Economic Trends</h2>
      
      <div className="relative mb-6">
        <div className="flex overflow-x-auto pb-2 -mx-6 px-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="flex flex-nowrap mx-auto p-1 bg-gray-900/60 border border-gray-700 rounded-xl space-x-1">
            {trends.map(trend => (
              <button
                key={trend.name}
                onClick={() => setActiveTab(trend.name)}
                className={`relative flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-300 focus:outline-none ${
                  activeTab === trend.name
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <span className="relative z-10">{trend.name}</span>
                {activeTab === trend.name && (
                  <div className="absolute inset-0 bg-teal-400/20 rounded-lg"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="animate-fadeInContent">
        {activeTrend && (
            <TrendAnalysis 
                key={activeTrend.name}
                data={activeTrend.data}
                topic={activeTrend.topic}
                lineColor={activeTrend.color}
            />
        )}
      </div>
    </div>
  );
};

export default TrendsSection;