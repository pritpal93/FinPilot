export interface UserData {
  age: number;
  annualIncome: number;
  investmentAmount: number;
  investmentHorizon: number;
  riskTolerance: 'Low' | 'Medium' | 'High';
  currency: string;
  investmentInterests?: string[];
}

export interface InvestmentSuggestion {
  name: string;
  type: string;
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  allocationPercentage: number;
}

export interface AdviceResponse {
  disclaimer: string;
  summary: string;
  suggestions: InvestmentSuggestion[];
}

export interface InvestmentTypeInfo {
  name:string;
  description: string;
  pros: string[];
  cons: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface Stock {
  ticker: string;
  name: string;
  marketCap: number; // In billions
  peRatio: number | null;
  dividendYield: number; // Percentage
  industry: string;
}

export interface MutualFund {
  ticker: string;
  name: string;
  category: 'Index Fund' | 'Growth Fund' | 'Value Fund' | 'Balanced Fund';
  expenseRatio: number; // Percentage
  ytdReturn: number; // Percentage
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface Bond {
  name: string;
  issuer: string;
  type: 'Government' | 'Corporate' | 'Municipal';
  couponRate: number; // Percentage
  maturityDate: string;
  creditRating: 'AAA' | 'AA' | 'A' | 'BBB' | 'BB' | 'B';
}


export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface EconomicDataPoint {
  date: string;
  value: number;
}

export interface InvestmentInsight {
  title: string;
  summary: string;
  category: string;
  content: string;
}

// FIX: Added missing Question interface for the risk assessment questionnaire.
export interface Question {
  text: string;
  options: {
    text: string;
    score: number;
  }[];
}

export interface MarketIndex {
  name: string;
  ticker: string;
  region: string;
  value: number;
  change: number;
  percentChange: number;
  status: 'open' | 'closed';
  category: 'Index' | 'Commodity' | 'Crypto';
}

export interface GroundingSource {
  web?: {
    uri: string;
    title: string;
  };
}

export interface CountryMarketCap {
  name: string;
  marketCap: number; // In trillions USD
  color: string;
}