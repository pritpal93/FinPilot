import React, { useState, useMemo } from 'react';

const CryptoCalculator: React.FC = () => {
  const [investment, setInvestment] = useState('1000');
  const [purchasePrice, setPurchasePrice] = useState('50000');
  const [sellingPrice, setSellingPrice] = useState('55000');

  const { coinsPurchased, totalSaleValue, profitLoss, roi } = useMemo(() => {
    const investmentNum = parseFloat(investment);
    const purchasePriceNum = parseFloat(purchasePrice);
    const sellingPriceNum = parseFloat(sellingPrice);

    if (isNaN(investmentNum) || isNaN(purchasePriceNum) || isNaN(sellingPriceNum) || purchasePriceNum <= 0) {
      return { coinsPurchased: 0, totalSaleValue: 0, profitLoss: 0, roi: 0 };
    }

    const coins = investmentNum / purchasePriceNum;
    const saleValue = coins * sellingPriceNum;
    const profit = saleValue - investmentNum;
    const returnOnInvestment = (profit / investmentNum) * 100;

    return {
      coinsPurchased: coins,
      totalSaleValue: saleValue,
      profitLoss: profit,
      roi: returnOnInvestment,
    };
  }, [investment, purchasePrice, sellingPrice]);

  const resultColor = profitLoss > 0 ? 'text-green-400' : profitLoss < 0 ? 'text-red-400' : 'text-gray-300';

  const InputField: React.FC<{ label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, value, onChange }) => (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-3"
        placeholder="0"
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 space-y-4">
        <h3 className="font-heading text-2xl font-semibold text-white">Enter Trade Details</h3>
        <InputField label="Investment Amount ($)" value={investment} onChange={e => setInvestment(e.target.value)} />
        <InputField label="Purchase Price (per coin, $)" value={purchasePrice} onChange={e => setPurchasePrice(e.target.value)} />
        <InputField label="Selling Price (per coin, $)" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)} />
      </div>
      
      <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 flex flex-col justify-center">
         <h3 className="font-heading text-2xl font-semibold text-white mb-4">Results</h3>
         <div className="space-y-3">
            <div className="flex justify-between text-sm">
                <span className="text-gray-400">Coins Purchased:</span>
                <span className="font-medium text-white">{coinsPurchased.toFixed(8)}</span>
            </div>
             <div className="flex justify-between text-sm">
                <span className="text-gray-400">Total Sale Value:</span>
                <span className="font-medium text-white">${totalSaleValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
             <div className="border-t border-gray-700 my-2"></div>
            <div className="flex justify-between items-center">
                <span className="text-gray-300 font-semibold">Profit / Loss:</span>
                <span className={`text-2xl font-bold ${resultColor}`}>
                    {profitLoss >= 0 ? '+' : '-'}${Math.abs(profitLoss).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-gray-300 font-semibold">Return on Investment:</span>
                <span className={`text-lg font-bold ${resultColor}`}>
                    {roi.toFixed(2)}%
                </span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CryptoCalculator;