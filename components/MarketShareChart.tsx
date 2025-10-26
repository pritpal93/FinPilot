import React, { useState, useMemo } from 'react';
import { countryMarketCapData } from '../data/marketData';

const MarketShareChart: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const { totalMarketCap, chartData } = useMemo(() => {
        const total = countryMarketCapData.reduce((sum, item) => sum + item.marketCap, 0);
        const data = countryMarketCapData.map(item => ({
            ...item,
            percentage: (item.marketCap / total) * 100,
        }));
        return { totalMarketCap: total, chartData: data };
    }, []);

    const viewBox = 100;
    const radius = 40;
    let accumulatedPercentage = 0;

    const getCoordinatesForPercent = (percent: number) => {
        const x = Math.cos(2 * Math.PI * percent) * radius;
        const y = Math.sin(2 * Math.PI * percent) * radius;
        return [x, y];
    };

    const segments = chartData.map((item) => {
        const startAngle = accumulatedPercentage;
        const endAngle = accumulatedPercentage + (item.percentage / 100);
        const [startX, startY] = getCoordinatesForPercent(startAngle);
        const [endX, endY] = getCoordinatesForPercent(endAngle);
        const largeArcFlag = (item.percentage / 100) > 0.5 ? 1 : 0;

        const pathData = [
            `M ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
        ].join(' ');

        accumulatedPercentage = endAngle;

        return {
            pathData,
            color: item.color,
        };
    });

    const activeItem = hoveredIndex !== null ? chartData[hoveredIndex] : null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-800/60 p-6 rounded-xl border border-gray-700">
            <div className="relative h-64 md:h-80 w-full">
                <svg width="100%" height="100%" viewBox={`-${viewBox / 2} -${viewBox / 2} ${viewBox} ${viewBox}`} className="transform -rotate-90">
                    <defs>
                        <filter id="market-chart-glow" x="-50%" y="-50%" width="200%" height="200%">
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
                            strokeWidth={15}
                            strokeLinecap="round"
                            className="transition-all duration-300 origin-center"
                            style={{
                                transform: hoveredIndex === index ? 'scale(1.03)' : 'scale(1)',
                                opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.3,
                                filter: hoveredIndex === index ? 'url(#market-chart-glow)' : 'none',
                            }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        />
                    ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                    {activeItem ? (
                        <>
                            <div className="text-4xl font-bold text-white transition-all duration-200">{activeItem.percentage.toFixed(1)}%</div>
                            <div className="text-sm text-gray-300 max-w-[150px] leading-tight transition-all duration-200">{activeItem.name}</div>
                            <div className="text-xs text-gray-400 mt-1">(${activeItem.marketCap.toFixed(1)}T)</div>
                        </>
                    ) : (
                        <>
                            <div className="font-heading text-2xl font-bold text-white">Global Cap</div>
                            <div className="text-sm text-gray-300">${totalMarketCap.toFixed(1)}T</div>
                        </>
                    )}
                </div>
            </div>
            
            <ul className="space-y-2">
                {chartData.map((item, index) => (
                    <li 
                        key={item.name} 
                        className={`p-2 rounded-lg transition-colors duration-200 flex items-center justify-between text-sm ${hoveredIndex === index ? 'bg-gray-700/50' : ''}`}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="flex items-center">
                            <span className="w-3 h-3 rounded-full mr-3 flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                            <span className="text-gray-300">{item.name}</span>
                        </div>
                        <div className="text-right">
                            <span className="font-semibold text-white">{item.percentage.toFixed(1)}%</span>
                            <span className="text-xs text-gray-400 ml-2">(${item.marketCap.toFixed(1)}T)</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MarketShareChart;
