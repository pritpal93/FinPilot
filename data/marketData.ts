import type { MarketIndex, CountryMarketCap } from '../types';

export const initialMarketData: MarketIndex[] = [
  // North America
  { name: 'S&P 500', ticker: 'SPX', region: 'USA', value: 5470.21, change: 25.40, percentChange: 0.47, status: 'open', category: 'Index' },
  { name: 'Dow Jones', ticker: 'DJI', region: 'USA', value: 39450.88, change: -120.62, percentChange: -0.31, status: 'open', category: 'Index' },
  { name: 'NASDAQ', ticker: 'NDX', region: 'USA', value: 17850.45, change: 180.11, percentChange: 1.02, status: 'open', category: 'Index' },
  { name: 'S&P/TSX', ticker: 'TSX', region: 'Canada', value: 21600.34, change: -45.12, percentChange: -0.21, status: 'open', category: 'Index' },
  // Europe
  { name: 'FTSE 100', ticker: 'UKX', region: 'UK', value: 8240.50, change: -38.45, percentChange: -0.46, status: 'open', category: 'Index' },
  { name: 'DAX', ticker: 'DAX', region: 'Germany', value: 18150.99, change: -185.70, percentChange: -1.01, status: 'open', category: 'Index' },
  { name: 'CAC 40', ticker: 'FCHI', region: 'France', value: 7630.12, change: -78.91, percentChange: -1.02, status: 'closed', category: 'Index' },
  { name: 'AEX', ticker: 'AEX', region: 'Netherlands', value: 925.77, change: -5.10, percentChange: -0.55, status: 'closed', category: 'Index' },
  { name: 'SMI', ticker: 'SMI', region: 'Switzerland', value: 12050.11, change: 60.25, percentChange: 0.50, status: 'closed', category: 'Index' },
  // Asia-Pacific
  { name: 'Nikkei 225', ticker: 'N225', region: 'Japan', value: 38600.56, change: 210.19, percentChange: 0.55, status: 'closed', category: 'Index' },
  { name: 'Hang Seng', ticker: 'HSI', region: 'Hong Kong', value: 18027.71, change: -0.81, percentChange: -0.00, status: 'closed', category: 'Index' },
  { name: 'SSE Comp', ticker: 'SSEC', region: 'China', value: 2998.14, change: -14.80, percentChange: -0.49, status: 'closed', category: 'Index' },
  { name: 'KOSPI', ticker: 'KS11', region: 'S. Korea', value: 2780.45, change: 12.30, percentChange: 0.44, status: 'closed', category: 'Index' },
  { name: 'TWII', ticker: 'TWII', region: 'Taiwan', value: 22813.70, change: -150.74, percentChange: -0.66, status: 'closed', category: 'Index' },
  { name: 'ASX 200', ticker: 'AS51', region: 'Australia', value: 7790.20, change: -5.80, percentChange: -0.07, status: 'closed', category: 'Index' },
  { name: 'NIFTY 50', ticker: 'NIFTY', region: 'India', value: 23510.80, change: 45.30, percentChange: 0.19, status: 'closed', category: 'Index' },
  // South America
  { name: 'Bovespa', ticker: 'BVSP', region: 'Brazil', value: 122636.50, change: -300.12, percentChange: -0.24, status: 'open', category: 'Index' },
  // Commodities & Others
  { name: 'Gold (GC=F)', ticker: 'GC=F', region: 'Commodity', value: 2330.50, change: -12.80, percentChange: -0.55, status: 'open', category: 'Commodity' },
  { name: 'Crude Oil (CL=F)', ticker: 'CL=F', region: 'Commodity', value: 80.75, change: 0.95, percentChange: 1.19, status: 'open', category: 'Commodity' },
  { name: 'Bitcoin', ticker: 'BTC-USD', region: 'Crypto', value: 65100.25, change: 1250.75, percentChange: 1.96, status: 'open', category: 'Crypto' },
  { name: 'VIX', ticker: 'VIX', region: 'Index', value: 13.20, change: 0.50, percentChange: 3.94, status: 'open', category: 'Index' },
];

export const simulateMarketUpdate = (data: MarketIndex[]): MarketIndex[] => {
  return data.map(index => {
    if (index.status === 'closed') {
      return index;
    }
    
    const randomFactor = (Math.random() - 0.5) * 0.1; // Small random fluctuation
    const newPercentChange = index.percentChange + randomFactor;
    const changeInValue = index.value * (randomFactor / 100);
    
    const newValue = index.value + changeInValue;
    const newChange = index.change + changeInValue;

    return {
      ...index,
      value: parseFloat(newValue.toFixed(2)),
      change: parseFloat(newChange.toFixed(2)),
      percentChange: parseFloat(newPercentChange.toFixed(2)),
    };
  });
};

export const countryMarketCapData: CountryMarketCap[] = [
    { name: 'United States', marketCap: 55.6, color: '#2DD4BF' }, // teal-400
    { name: 'China', marketCap: 12.1, color: '#60A5FA' }, // blue-400
    { name: 'Japan', marketCap: 6.7, color: '#F472B6' }, // pink-400
    { name: 'India', marketCap: 4.5, color: '#FB923C' }, // orange-400
    { name: 'United Kingdom', marketCap: 3.5, color: '#A78BFA' }, // violet-400
    { name: 'France', marketCap: 3.4, color: '#FBBF24' }, // amber-400
    { name: 'Canada', marketCap: 3.3, color: '#EC4899' }, // pink-500
    { name: 'Rest of World', marketCap: 20.9, color: '#6B7280' }, // gray-500
];