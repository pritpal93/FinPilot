import React, { useState, useEffect, useCallback } from 'react';
import { getInvestmentInsights } from '../services/geminiService';
import type { InvestmentInsight, GroundingSource } from '../types';
import InsightCard from './InsightCard';

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-6">
        {[...Array(2)].map((_, i) => (
            <div key={i} className="glass-pane p-6 animate-pulse">
                <div className="flex justify-end mb-4">
                    <div className="h-5 bg-gray-700 rounded-full w-1/4"></div>
                </div>
                <div className="h-6 bg-gray-700 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            </div>
        ))}
    </div>
);

const InsightsFeed: React.FC = () => {
    const [data, setData] = useState<{ insights: InvestmentInsight[]; sources: GroundingSource[] } | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchInsights = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setData(null);
        try {
            const result = await getInvestmentInsights();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInsights();
    }, [fetchInsights]);

    return (
        <div className="my-8 glass-pane p-6 animate-fadeInContent">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h2 className="font-heading text-4xl font-bold text-center sm:text-left bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">AI-Powered Market Insights</h2>
                <button
                    onClick={fetchInsights}
                    disabled={isLoading}
                    className="flex-shrink-0 inline-flex items-center justify-center px-4 py-2 border border-gray-600 text-sm font-medium rounded-lg text-gray-300 bg-gray-700/50 hover:bg-gray-700 hover:text-white transition-all duration-300 shadow-sm disabled:opacity-50"
                >
                     <svg className={`w-5 h-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l5 5M20 20l-5-5" /></svg>
                    {isLoading ? 'Refreshing...' : 'Refresh Feed'}
                </button>
            </div>

            {isLoading && <LoadingSkeleton />}

            {error && (
                 <div className="bg-red-900/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-center" role="alert">
                    <strong className="font-bold">Failed to load insights: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            {!isLoading && !error && data && (
                <>
                    <div className="space-y-6">
                        {data.insights.map((insight, index) => (
                            <InsightCard key={index} insight={insight} />
                        ))}
                    </div>
                     {data.sources && data.sources.length > 0 && (
                        <div className="mt-8 pt-6 border-t border-gray-700">
                            <h3 className="font-heading text-xl font-semibold text-gray-300 mb-3">Sources</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                                {data.sources.filter(source => source.web).map((source, index) => (
                                    <li key={index} className="truncate">
                                        <a href={source.web!.uri} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-teal-400 hover:text-teal-300 underline transition-colors group">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                            <span className="truncate group-hover:text-clip">{source.web!.title || source.web!.uri}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default InsightsFeed;