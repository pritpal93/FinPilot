import React from 'react';
import { initialMarketData } from '../data/marketData';
import { mutualFundData } from '../data/stockData';
import MarketIndexCard from './MarketIndexCard';
import type { MutualFund } from '../types';

const Dashboard: React.FC = () => {
    // Top 6 market indices for a quick snapshot
    const keyIndices = initialMarketData.slice(0, 6);

    // Top 5 mutual funds by YTD return
    const featuredFunds = [...mutualFundData]
        .sort((a, b) => b.ytdReturn - a.ytdReturn)
        .slice(0, 5);

    return (
        <div className="space-y-8 glass-pane h-full p-6">
            <div>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">Market Snapshot</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {keyIndices.map(index => (
                        <MarketIndexCard key={index.ticker} index={index} />
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">Featured Mutual Funds</h3>
                <div className="overflow-x-auto bg-gray-800/60 rounded-xl border border-gray-700">
                    <table className="min-w-full text-sm text-left text-gray-300">
                        <thead className="bg-gray-700/50 text-xs uppercase text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Fund Name</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">YTD Return</th>
                                <th scope="col" className="px-6 py-3">Risk</th>
                            </tr>
                        </thead>
                        <tbody>
                            {featuredFunds.map((fund: MutualFund) => (
                                <tr key={fund.ticker} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold">{fund.name}</div>
                                        <div className="font-mono text-xs text-teal-400">{fund.ticker}</div>
                                    </td>
                                    <td className="px-6 py-4">{fund.category}</td>
                                    <td className="px-6 py-4 font-semibold text-green-400">{fund.ytdReturn.toFixed(2)}%</td>
                                    <td className="px-6 py-4">{fund.riskLevel}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
