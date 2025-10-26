import React, { useState, useMemo } from 'react';
import SliderInput from './SliderInput';
import CalculatorPieChart from './CalculatorPieChart';

const CompoundInterestCalculator: React.FC = () => {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(10);
  const [compoundsPerYear, setCompoundsPerYear] = useState(12); // Monthly

  const { futureValue, totalInterest, principalAmount } = useMemo(() => {
    const P = principal;
    const r = rate / 100;
    const n = compoundsPerYear;
    const t = years;

    const amount = P * Math.pow(1 + (r / n), n * t);
    const interest = amount - P;

    return {
      futureValue: amount,
      totalInterest: interest,
      principalAmount: P,
    };
  }, [principal, rate, years, compoundsPerYear]);
  
  const pieChartData = [
      { label: 'Principal', value: principalAmount, color: '#134E4A' }, // teal-900
      { label: 'Interest', value: totalInterest, color: '#2DD4BF' } // teal-400
  ];

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 space-y-5">
        <SliderInput
          label="Initial Investment ($)"
          min={100}
          max={100000}
          step={100}
          value={principal}
          onChange={setPrincipal}
        />
        <SliderInput
          label="Annual Interest Rate (%)"
          min={1}
          max={25}
          step={0.1}
          value={rate}
          onChange={setRate}
        />
        <SliderInput
          label="Investment Period (Years)"
          min={1}
          max={50}
          step={1}
          value={years}
          onChange={setYears}
        />
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Compounding Frequency</label>
          <select 
            value={compoundsPerYear} 
            onChange={(e) => setCompoundsPerYear(Number(e.target.value))}
            className="w-full bg-gray-800/60 border-gray-700 rounded-lg shadow-sm focus:ring-teal-400 focus:border-teal-400 text-sm p-3"
          >
            <option value={1}>Annually</option>
            <option value={2}>Semi-Annually</option>
            <option value={4}>Quarterly</option>
            <option value={12}>Monthly</option>
            <option value={365}>Daily</option>
          </select>
        </div>
      </div>
      
      <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 sticky top-8">
        <h3 className="font-heading text-2xl font-semibold text-white mb-4 text-center">Projected Growth</h3>
        <div className="h-52 mb-4">
            <CalculatorPieChart data={pieChartData} />
        </div>
        <div className="space-y-2 text-center">
            <div className="text-sm text-gray-400">Future Value</div>
            <div className="text-4xl font-bold text-white">${futureValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <div className="flex justify-center gap-6 pt-2">
                <div>
                    <div className="text-xs text-gray-400 flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-teal-900 mr-1.5"></span>Principal</div>
                    <div className="font-semibold text-gray-200">${principalAmount.toLocaleString()}</div>
                </div>
                 <div>
                    <div className="text-xs text-gray-400 flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-teal-400 mr-1.5"></span>Interest</div>
                    <div className="font-semibold text-gray-200">${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundInterestCalculator;