import React, { useState, useEffect } from 'react';
import { investmentTypes } from '../data/investmentData';
import type { InvestmentTypeInfo } from '../types';
import RiskIndicator from './RiskIndicator';
import StockScreener from './StockScreener';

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

const ProIcon = () => (
  <svg className="w-5 h-5 text-green-400 flex-shrink-0 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ConIcon = () => (
  <svg className="w-5 h-5 text-red-400 flex-shrink-0 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


const LearnSection: React.FC = () => {
    const [selectedType, setSelectedType] = useState<InvestmentTypeInfo | null>(investmentTypes[0]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredInvestmentTypes = investmentTypes.filter(type =>
        type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        type.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    useEffect(() => {
        const isSelectedVisible = filteredInvestmentTypes.some(t => t.name === selectedType?.name);
        if (!isSelectedVisible) {
            setSelectedType(filteredInvestmentTypes.length > 0 ? filteredInvestmentTypes[0] : null);
        }
    }, [searchTerm, selectedType, filteredInvestmentTypes]);


    return (
        <div className="my-8 glass-pane p-6 animate-fadeInContent">
            <h2 className="font-heading text-4xl font-bold text-center mb-2 bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Investment Guide</h2>
            
            <div className="mb-6 max-w-lg mx-auto">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </div>
                <input
                  type="search"
                  placeholder="Search investment types..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full input-glow pl-10"
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Tabs on the side */}
                <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible -mx-4 px-4 md:-mx-0 md:px-0 pb-2 md:pb-0 md:w-1/4">
                    {filteredInvestmentTypes.length > 0 ? (
                        filteredInvestmentTypes.map(type => (
                            <button
                                key={type.name}
                                onClick={() => setSelectedType(type)}
                                className={`flex-shrink-0 text-left md:w-full p-3 rounded-lg text-sm font-medium transition-colors duration-200 mb-1 flex items-center justify-between ${selectedType?.name === type.name ? 'bg-teal-400/20 text-teal-300' : 'text-gray-300 hover:bg-gray-700/50'}`}
                            >
                                <span className="truncate pr-2">{type.name}</span>
                                <RiskIndicator riskLevel={type.riskLevel} />
                            </button>
                        ))
                    ) : (
                        <p className="text-gray-400 text-sm">No investment types found.</p>
                    )}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                    {selectedType ? (
                        <div key={selectedType.name} className="animate-fadeInContent">
                            <div className="bg-gray-900/40 p-6 rounded-xl border border-gray-700">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-heading text-3xl font-bold text-white">{selectedType.name}</h3>
                                    <RiskBadge riskLevel={selectedType.riskLevel} />
                                </div>
                                <p className="text-gray-300 mb-6">{selectedType.description}</p>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-heading text-lg font-semibold text-green-400 mb-2">Pros</h4>
                                        <ul className="space-y-3 text-gray-300 text-sm">
                                            {selectedType.pros.map((pro, i) => (
                                            <li key={i} className="flex items-start">
                                                <ProIcon />
                                                <span>{pro}</span>
                                            </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-heading text-lg font-semibold text-red-400 mb-2">Cons</h4>
                                        <ul className="space-y-3 text-gray-300 text-sm">
                                            {selectedType.cons.map((con, i) => (
                                            <li key={i} className="flex items-start">
                                                <ConIcon />
                                                <span>{con}</span>
                                            </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                             { (selectedType.name === 'Stocks (Equities)' || selectedType.name === 'Mutual Funds' || selectedType.name === 'Bonds (Fixed Income)') &&
                                <div className="mt-8">
                                    <h3 className="font-heading text-2xl font-semibold text-white mb-4">Explore & Filter {selectedType.name}</h3>
                                    {selectedType.name === 'Stocks (Equities)' && <StockScreener assetType="stock" />}
                                    {selectedType.name === 'Mutual Funds' && <StockScreener assetType="mutualFund" />}
                                    {selectedType.name === 'Bonds (Fixed Income)' && <StockScreener assetType="bond" />}
                                </div>
                            }
                        </div>
                    ) : (
                        <div className="flex h-full items-center justify-center bg-gray-900/40 p-6 rounded-xl border-2 border-dashed border-gray-700">
                           <p className="text-gray-400">Select an investment type or try a different search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LearnSection;