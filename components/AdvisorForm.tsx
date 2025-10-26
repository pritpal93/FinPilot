import React, { useState, useEffect } from 'react';
import type { UserData } from '../types';
import RiskQuestionnaire from './RiskQuestionnaire';

interface AdvisorFormProps {
  onSubmit: (userData: UserData) => void;
  isLoading: boolean;
}

const currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'CAD', 'AUD'];

const AdvisorForm: React.FC<AdvisorFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserData>({
    age: 30,
    annualIncome: 75000,
    investmentAmount: 10000,
    investmentHorizon: 10,
    riskTolerance: 'Medium',
    currency: 'USD',
    investmentInterests: [],
  });
  
  const [errors, setErrors] = useState<Partial<Record<keyof UserData, string>>>({});
  const [saveButtonText, setSaveButtonText] = useState('Save Profile');
  const [isQuestionnaireOpen, setIsQuestionnaireOpen] = useState(false);

  useEffect(() => {
    try {
      const savedProfileString = localStorage.getItem('savedProfile');
      if (savedProfileString) {
        const savedProfile = JSON.parse(savedProfileString) as UserData;
        setFormData(savedProfile);
      }
    } catch (e) {
      console.error("Failed to parse saved profile from localStorage", e);
      localStorage.removeItem('savedProfile');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: Number(value) }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleRiskChange = (risk: 'Low' | 'Medium' | 'High') => {
    setFormData(prev => ({ ...prev, riskTolerance: risk }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => {
        const interests = prev.investmentInterests || [];
        const newInterests = interests.includes(interest)
            ? interests.filter(i => i !== interest)
            : [...interests, interest];
        return { ...prev, investmentInterests: newInterests };
    });
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof UserData, string>> = {};
    if (formData.age <= 17) newErrors.age = "Must be 18 or older.";
    if (formData.annualIncome <= 0) newErrors.annualIncome = "Must be positive.";
    if (formData.investmentAmount <= 0) newErrors.investmentAmount = "Must be positive.";
    if (formData.investmentHorizon <= 0) newErrors.investmentHorizon = "Must be at least 1 year.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleSaveProfile = () => {
    try {
      localStorage.setItem('savedProfile', JSON.stringify(formData));
      setSaveButtonText('Saved!');
    } catch (e) {
      console.error("Failed to save profile to localStorage", e);
      setSaveButtonText('Error!');
    } finally {
      setTimeout(() => setSaveButtonText('Save Profile'), 2000);
    }
  };

  const handleQuestionnaireComplete = (riskLevel: 'Low' | 'Medium' | 'High') => {
    setFormData(prev => ({ ...prev, riskTolerance: riskLevel }));
    setIsQuestionnaireOpen(false);
  };

  const RiskButton: React.FC<{
    level: 'Low' | 'Medium' | 'High';
    current: 'Low' | 'Medium' | 'High';
    onClick: (level: 'Low' | 'Medium' | 'High') => void;
  }> = ({ level, current, onClick }) => {
    const isActive = level === current;
    const baseClasses = 'relative flex-1 py-3 px-2 text-sm font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-teal-400';
    const activeClasses = 'text-white';
    const inactiveClasses = 'text-gray-300 hover:text-white';
    
    return (
      <button
        type="button"
        onClick={() => onClick(level)}
        className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
      >
        <span className="relative z-10">{level}</span>
        {isActive && 
          <div 
             className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                level === 'Low' ? 'bg-lime-400/80 shadow-[0_0_15px_rgba(163,230,53,0.5)]' : 
                level === 'Medium' ? 'bg-amber-400/80 shadow-[0_0_15px_rgba(251,191,36,0.5)]' : 
                'bg-pink-400/80 shadow-[0_0_15px_rgba(244,114,182,0.5)]'
             }`}
          ></div>
        }
      </button>
    );
  };


  return (
    <div className="glass-pane p-6 sticky top-8">
      <h2 className="font-heading text-4xl font-bold mb-6 text-white bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-400">Your Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Input Field: Age */}
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-300 mb-1.5">Age</label>
          <input type="number" name="age" id="age" value={formData.age} onChange={handleChange} className="input-glow w-full" />
          {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Currency Selector */}
          <div>
            <label htmlFor="currency" className="block text-sm font-medium text-gray-300 mb-1.5">Currency</label>
            <select
              name="currency"
              id="currency"
              value={formData.currency}
              onChange={handleSelectChange}
              className="input-glow w-full"
            >
              {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {/* Input Field: Investment Horizon */}
          <div>
            <label htmlFor="investmentHorizon" className="block text-sm font-medium text-gray-300 mb-1.5">Horizon (Years)</label>
            <input type="number" name="investmentHorizon" id="investmentHorizon" value={formData.investmentHorizon} onChange={handleChange} className="input-glow w-full" />
            {errors.investmentHorizon && <p className="text-red-400 text-xs mt-1">{errors.investmentHorizon}</p>}
          </div>
        </div>

        {/* Input Field: Annual Income */}
        <div>
          <label htmlFor="annualIncome" className="block text-sm font-medium text-gray-300 mb-1.5">Annual Income ({formData.currency})</label>
          <input type="number" name="annualIncome" id="annualIncome" value={formData.annualIncome} onChange={handleChange} className="input-glow w-full" />
          {errors.annualIncome && <p className="text-red-400 text-xs mt-1">{errors.annualIncome}</p>}
        </div>
        
        {/* Input Field: Investment Amount */}
        <div>
          <label htmlFor="investmentAmount" className="block text-sm font-medium text-gray-300 mb-1.5">Amount to Invest ({formData.currency})</label>
          <input type="number" name="investmentAmount" id="investmentAmount" value={formData.investmentAmount} onChange={handleChange} className="input-glow w-full" />
          {errors.investmentAmount && <p className="text-red-400 text-xs mt-1">{errors.investmentAmount}</p>}
        </div>

        {/* Risk Tolerance */}
        <div>
           <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-300">Risk Tolerance</label>
             <button
              type="button"
              onClick={() => setIsQuestionnaireOpen(true)}
              className="text-sm font-medium text-teal-400 hover:text-teal-300 transition-colors duration-200 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-teal-400 rounded-md px-2 py-1"
              aria-label="Assess your risk tolerance"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              Assess My Risk
            </button>
          </div>
          <div className="flex gap-2 bg-gray-900/60 p-1 rounded-xl">
            <RiskButton level="Low" current={formData.riskTolerance} onClick={handleRiskChange} />
            <RiskButton level="Medium" current={formData.riskTolerance} onClick={handleRiskChange} />
            <RiskButton level="High" current={formData.riskTolerance} onClick={handleRiskChange} />
          </div>
        </div>

        {/* Investment Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Investment Interests (Optional)</label>
          <div className="flex flex-wrap gap-2">
            {['ETFs', 'Stocks', 'Mutual Funds', 'Bonds', 'Crypto', 'Real Estate'].map(interest => (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestToggle(interest)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 border ${
                  formData.investmentInterests?.includes(interest)
                    ? 'bg-teal-400/20 border-teal-400 text-teal-300'
                    : 'bg-gray-700/30 border-gray-600 text-gray-300 hover:bg-gray-700/60 hover:border-gray-500'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : 'Get My Plan'}
          </button>
           <button
            type="button"
            onClick={handleSaveProfile}
            className="w-full sm:w-auto justify-center py-3 px-4 bg-gray-700/50 border border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-gray-500 transition-all duration-300"
          >
            {saveButtonText}
          </button>
        </div>
      </form>
       {isQuestionnaireOpen && (
        <RiskQuestionnaire 
          onComplete={handleQuestionnaireComplete}
          onClose={() => setIsQuestionnaireOpen(false)}
        />
      )}
    </div>
  );
};

export default AdvisorForm;