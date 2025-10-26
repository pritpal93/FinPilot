import React, { useState } from 'react';
import type { InvestmentInsight } from '../types';

interface InsightCardProps {
    insight: InvestmentInsight;
}

const CategoryBadge: React.FC<{ category: string }> = ({ category }) => {
    const colorMap: { [key: string]: string } = {
        'Market Trend': 'bg-blue-500/20 text-blue-300 ring-blue-500/30',
        'Tech Spotlight': 'bg-purple-500/20 text-purple-300 ring-purple-500/30',
        'Economic Indicator': 'bg-amber-500/20 text-amber-300 ring-amber-500/30',
        'Investing 101': 'bg-teal-500/20 text-teal-300 ring-teal-500/30',
    };
    const color = colorMap[category] || 'bg-gray-600 text-gray-200 ring-gray-500/30';
    return (
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ring-1 ring-inset ${color}`}>
            {category}
        </span>
    );
};

const InsightCard: React.FC<InsightCardProps> = ({ insight }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="glass-pane p-6 transition-all duration-300 card-glow-hover">
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-3">
                <h3 className="font-heading text-2xl font-bold text-white order-2 sm:order-1">{insight.title}</h3>
                <div className="order-1 sm:order-2 flex-shrink-0">
                   <CategoryBadge category={insight.category} />
                </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">{insight.summary}</p>

            <div
                className="prose prose-sm prose-invert max-w-none transition-all duration-500 ease-in-out overflow-hidden"
                style={{ maxHeight: isExpanded ? '1000px' : '0' }}
            >
                <div className="prose-p:text-gray-300 prose-headings:text-gray-200 whitespace-pre-wrap">{insight.content}</div>
            </div>

            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-4 text-sm font-semibold text-teal-400 hover:text-teal-300 transition-colors flex items-center"
            >
                {isExpanded ? 'Show Less' : 'Read More'}
                 <svg className={`w-4 h-4 ml-1.5 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
        </div>
    );
};

export default InsightCard;