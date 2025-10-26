import React, { useState, useMemo } from 'react';
import { stockData, mutualFundData, bondData } from '../data/stockData';
import type { Stock, MutualFund, Bond } from '../types';

const SortIcon: React.FC<{ direction: 'asc' | 'desc' | 'none' }> = ({ direction }) => {
  if (direction === 'none') return <svg className="w-4 h-4 inline-block ml-1 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>;
  return (
    <svg className="w-4 h-4 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={direction === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
    </svg>
  );
};

interface AssetScreenerProps {
  assetType?: 'stock' | 'mutualFund' | 'bond';
}

const StockScreener: React.FC<AssetScreenerProps> = ({ assetType = 'stock' }) => {
  // Common state
  const [sortConfig, setSortConfig] = useState<any>({ key: assetType === 'stock' ? 'marketCap' : 'name', direction: assetType === 'stock' ? 'desc' : 'asc' });

  // Stock filters
  const [marketCapFilter, setMarketCapFilter] = useState<string>('any');
  const [peMin, setPeMin] = useState<string>('');
  const [peMax, setPeMax] = useState<string>('');
  const [yieldMin, setYieldMin] = useState<string>('');
  const [yieldMax, setYieldMax] = useState<string>('');
  const [industryFilter, setIndustryFilter] = useState<string>('any');
  
  // Mutual Fund filters
  const [fundCategoryFilter, setFundCategoryFilter] = useState<string>('any');
  const [expenseRatioMax, setExpenseRatioMax] = useState<string>('');
  const [ytdReturnMin, setYtdReturnMin] = useState<string>('');

  // Bond filters
  const [bondTypeFilter, setBondTypeFilter] = useState<string>('any');
  const [creditRatingFilter, setCreditRatingFilter] = useState<string>('any');

  const industries = useMemo(() => ['any', ...Array.from(new Set(stockData.map(s => s.industry))).sort()], []);
  const fundCategories = useMemo(() => ['any', ...Array.from(new Set(mutualFundData.map(f => f.category))).sort()], []);
  const bondTypes = useMemo(() => ['any', ...Array.from(new Set(bondData.map(b => b.type))).sort()], []);
  const creditRatings = useMemo(() => ['any', ...Array.from(new Set(bondData.map(b => b.creditRating))).sort((a,b) => a.localeCompare(b))], []);

  const filteredAndSortedAssets = useMemo(() => {
    let assets: any[];
    
    // Filtering logic
    if (assetType === 'stock') {
      assets = stockData.filter(stock => {
        if (marketCapFilter !== 'any') {
            const cap = stock.marketCap;
            if (marketCapFilter === 'small' && cap >= 2) return false;
            if (marketCapFilter === 'medium' && (cap < 2 || cap >= 10)) return false;
            if (marketCapFilter === 'large' && cap < 10) return false;
        }
        const pe = stock.peRatio;
        if (pe !== null) {
            if (peMin && pe < parseFloat(peMin)) return false;
            if (peMax && pe > parseFloat(peMax)) return false;
        } else if (peMin || peMax) {
            return false;
        }
        if (yieldMin && stock.dividendYield < parseFloat(yieldMin)) return false;
        if (yieldMax && stock.dividendYield > parseFloat(yieldMax)) return false;
        if (industryFilter !== 'any' && stock.industry !== industryFilter) return false;
        return true;
      });
    } else if (assetType === 'mutualFund') {
        assets = mutualFundData.filter(fund => {
            if (fundCategoryFilter !== 'any' && fund.category !== fundCategoryFilter) return false;
            if (expenseRatioMax && fund.expenseRatio > parseFloat(expenseRatioMax)) return false;
            if (ytdReturnMin && fund.ytdReturn < parseFloat(ytdReturnMin)) return false;
            return true;
        });
    } else { // bond
        assets = bondData.filter(bond => {
            if (bondTypeFilter !== 'any' && bond.type !== bondTypeFilter) return false;
            if (creditRatingFilter !== 'any' && bond.creditRating !== creditRatingFilter) return false;
            return true;
        });
    }

    // Sorting logic
    assets.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue === null) return 1;
      if (bValue === null) return -1;
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return assets;
  }, [
      assetType, sortConfig,
      marketCapFilter, peMin, peMax, yieldMin, yieldMax, industryFilter,
      fundCategoryFilter, expenseRatioMax, ytdReturnMin,
      bondTypeFilter, creditRatingFilter
  ]);

  const handleSort = (key: keyof Stock | keyof MutualFund | keyof Bond) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const FilterInput: React.FC<{ label: string; placeholder: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, placeholder, value, onChange }) => (
      <div>
        <label className="text-xs text-gray-400">{label}</label>
        <input type="number" placeholder={placeholder} value={value} onChange={onChange} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1" />
      </div>
  );

  const stockFilters = (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-800/60 rounded-xl border border-gray-700 mb-6">
        <div>
            <label className="text-xs text-gray-400">Market Cap</label>
            <select value={marketCapFilter} onChange={e => setMarketCapFilter(e.target.value)} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1">
                <option value="any">Any</option>
                <option value="large">Large-cap (&gt;$10B)</option>
                <option value="medium">Mid-cap ($2B-$10B)</option>
                <option value="small">Small-cap (&lt;$2B)</option>
            </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
            <FilterInput label="P/E Ratio (Min)" placeholder="Min" value={peMin} onChange={e => setPeMin(e.target.value)} />
            <FilterInput label="P/E Ratio (Max)" placeholder="Max" value={peMax} onChange={e => setPeMax(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-2">
            <FilterInput label="Div. Yield % (Min)" placeholder="Min" value={yieldMin} onChange={e => setYieldMin(e.target.value)} />
            <FilterInput label="Div. Yield % (Max)" placeholder="Max" value={yieldMax} onChange={e => setYieldMax(e.target.value)} />
        </div>
        <div className="md:col-span-2">
            <label className="text-xs text-gray-400">Industry</label>
            <select value={industryFilter} onChange={e => setIndustryFilter(e.target.value)} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1">
                {industries.map(i => <option key={i} value={i}>{i.charAt(0).toUpperCase() + i.slice(1)}</option>)}
            </select>
        </div>
    </div>
  );

  const mutualFundFilters = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-800/60 rounded-xl border border-gray-700 mb-6">
        <div>
            <label className="text-xs text-gray-400">Category</label>
            <select value={fundCategoryFilter} onChange={e => setFundCategoryFilter(e.target.value)} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1">
                {fundCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
        <FilterInput label="Expense Ratio % (Max)" placeholder="Max" value={expenseRatioMax} onChange={e => setExpenseRatioMax(e.target.value)} />
        <FilterInput label="YTD Return % (Min)" placeholder="Min" value={ytdReturnMin} onChange={e => setYtdReturnMin(e.target.value)} />
    </div>
  );

  const bondFilters = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-800/60 rounded-xl border border-gray-700 mb-6">
        <div>
            <label className="text-xs text-gray-400">Issuer Type</label>
            <select value={bondTypeFilter} onChange={e => setBondTypeFilter(e.target.value)} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1">
                {bondTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
        </div>
        <div>
            <label className="text-xs text-gray-400">Min. Credit Rating</label>
            <select value={creditRatingFilter} onChange={e => setCreditRatingFilter(e.target.value)} className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-2 mt-1">
                {creditRatings.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
        </div>
    </div>
  );

  const renderTable = () => {
    let headers: { key: any; label: string }[] = [];
    let body;

    if (assetType === 'stock') {
        headers = [
            { key: 'ticker', label: 'Ticker' }, { key: 'name', label: 'Company Name' },
            { key: 'marketCap', label: 'Market Cap (B)' }, { key: 'peRatio', label: 'P/E Ratio' },
            { key: 'dividendYield', label: 'Div. Yield (%)' }, { key: 'industry', label: 'Industry' },
        ];
        body = filteredAndSortedAssets.map((stock: Stock) => (
            <tr key={stock.ticker} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 font-mono font-bold text-teal-400">{stock.ticker}</td>
                <td className="px-6 py-4">{stock.name}</td>
                <td className="px-6 py-4">${stock.marketCap.toLocaleString()}</td>
                <td className="px-6 py-4">{stock.peRatio !== null ? stock.peRatio.toFixed(2) : 'N/A'}</td>
                <td className="px-6 py-4">{stock.dividendYield.toFixed(2)}%</td>
                <td className="px-6 py-4">{stock.industry}</td>
            </tr>
        ));
    } else if (assetType === 'mutualFund') {
        headers = [
            { key: 'ticker', label: 'Ticker' }, { key: 'name', label: 'Fund Name' },
            { key: 'category', label: 'Category' }, { key: 'expenseRatio', label: 'Expense Ratio (%)' },
            { key: 'ytdReturn', label: 'YTD Return (%)' }, { key: 'riskLevel', label: 'Risk' },
        ];
        body = filteredAndSortedAssets.map((fund: MutualFund) => (
            <tr key={fund.ticker} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 font-mono font-bold text-teal-400">{fund.ticker}</td>
                <td className="px-6 py-4">{fund.name}</td>
                <td className="px-6 py-4">{fund.category}</td>
                <td className="px-6 py-4">{fund.expenseRatio.toFixed(2)}%</td>
                <td className="px-6 py-4">{fund.ytdReturn.toFixed(2)}%</td>
                <td className="px-6 py-4">{fund.riskLevel}</td>
            </tr>
        ));
    } else { // bond
        headers = [
            { key: 'name', label: 'Bond Name' }, { key: 'issuer', label: 'Issuer' },
            { key: 'type', label: 'Type' }, { key: 'couponRate', label: 'Coupon (%)' },
            { key: 'maturityDate', label: 'Maturity' }, { key: 'creditRating', label: 'Rating' },
        ];
        body = filteredAndSortedAssets.map((bond: Bond, i) => (
            <tr key={`${bond.name}-${i}`} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4">{bond.name}</td>
                <td className="px-6 py-4">{bond.issuer}</td>
                <td className="px-6 py-4">{bond.type}</td>
                <td className="px-6 py-4">{bond.couponRate.toFixed(2)}%</td>
                <td className="px-6 py-4">{bond.maturityDate}</td>
                <td className="px-6 py-4 font-mono font-bold">{bond.creditRating}</td>
            </tr>
        ));
    }

    return (
        <div className="overflow-x-auto bg-gray-800/60 rounded-xl border border-gray-700">
            <table className="min-w-full text-sm text-left text-gray-300">
                <thead className="bg-gray-700/50 text-xs uppercase text-gray-400">
                    <tr>
                    {headers.map(({ key, label }) => (
                        <th key={key} scope="col" className="px-6 py-3">
                        <button onClick={() => handleSort(key)} className="flex items-center hover:text-white transition-colors">
                            {label}
                            <SortIcon direction={sortConfig.key === key ? sortConfig.direction : 'none'} />
                        </button>
                        </th>
                    ))}
                    </tr>
                </thead>
                <tbody>
                    {filteredAndSortedAssets.length > 0 ? body : (
                        <tr>
                            <td colSpan={headers.length} className="text-center py-8 text-gray-400">No assets match the current filters.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
        {assetType === 'stock' && stockFilters}
        {assetType === 'mutualFund' && mutualFundFilters}
        {assetType === 'bond' && bondFilters}
        {renderTable()}
    </div>
  );
};

export default StockScreener;