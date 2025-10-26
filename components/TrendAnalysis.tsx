import React, { useState } from 'react';
import type { EconomicDataPoint } from '../types';
import { getEconomicTrendAnalysis } from '../services/geminiService';
import LineChart from './LineChart';

interface TrendAnalysisProps {
  data: EconomicDataPoint[];
  topic: string;
  lineColor: string;
}

const AnalysisDisplay: React.FC<{ analysis: string }> = ({ analysis }) => {
  const parts = analysis.split('###');
  const titles = ["Key Trends", "Potential Causes", "Impact for Investors"];
  return (
    <div className="space-y-4 text-gray-300">
      {parts.map((part, index) => (
        <div key={index}>
          <h4 className="font-heading text-xl font-semibold text-white mb-2">{titles[index]}</h4>
          <div className="space-y-1 text-sm leading-relaxed">
            {part.trim().split('*').map((item, i) => item.trim() && <p key={i} className="flex"><span className="mr-2 text-teal-400">∙</span>{item.trim()}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
};

const TrendAnalysis: React.FC<TrendAnalysisProps> = ({ data, topic, lineColor }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await getEconomicTrendAnalysis(topic, data);
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700">
        <h3 className="font-heading text-2xl font-semibold text-white mb-4 text-center">{topic} (%)</h3>
        <div className="h-64 md:h-80">
          <LineChart data={data} lineColor={lineColor} />
        </div>
      </div>
      
      <div className="text-center">
        <button 
          onClick={handleAnalyze} 
          disabled={isLoading}
          className="w-full sm:w-auto justify-center py-3 px-6 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center mx-auto hover:shadow-lg hover:shadow-teal-500/20"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : 'Analyze Trend with AI'}
        </button>
      </div>

      {error && (
         <div className="bg-red-900/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
        </div>
      )}

      {analysis && (
          <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 animate-fadeInContent">
              <AnalysisDisplay analysis={analysis} />
          </div>
      )}
    </div>
  );
};

export default TrendAnalysis;