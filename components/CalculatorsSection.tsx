import React, { useState } from 'react';
import CompoundInterestCalculator from './CompoundInterestCalculator';
import CryptoCalculator from './CryptoCalculator';
import StockScreener from './StockScreener';

const calculators = [
  { name: 'Compound Interest', component: CompoundInterestCalculator },
  { name: 'Crypto Profit', component: CryptoCalculator },
  { name: 'Stock Screener', component: StockScreener },
];

const CalculatorsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(calculators[0].name);

  const ActiveCalculator = calculators.find(c => c.name === activeTab)?.component;

  return (
    <div className="my-8 glass-pane p-6 animate-fadeInContent">
      <h2 className="font-heading text-4xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Financial Calculators</h2>
      
      <div className="flex justify-center mb-6">
        <div className="flex p-1 bg-gray-900/60 border border-gray-700 rounded-xl">
          {calculators.map(calculator => (
            <button
              key={calculator.name}
              onClick={() => setActiveTab(calculator.name)}
              className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-300 focus:outline-none ${
                activeTab === calculator.name
                  ? 'text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <span className="relative z-10">{calculator.name}</span>
              {activeTab === calculator.name && (
                <div className="absolute inset-0 bg-teal-400/20 rounded-lg"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-fadeInContent">
        {ActiveCalculator && <ActiveCalculator />}
      </div>
    </div>
  );
};

export default CalculatorsSection;