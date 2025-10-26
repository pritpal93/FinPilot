import type { InvestmentTypeInfo } from '../types';

export const investmentTypes: InvestmentTypeInfo[] = [
  {
    name: 'Mutual Funds',
    description: 'A mutual fund pools money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities. Professionally managed, they offer instant diversification.',
    pros: [
      'Professionally managed by fund managers.',
      'Instant diversification across many assets.',
      'High liquidity, easy to buy and sell.',
    ],
    cons: [
      'Annual fees (expense ratios) can reduce returns.',
      'No control over the specific stocks chosen.',
      'Can incur capital gains taxes.',
    ],
    riskLevel: 'Medium',
  },
  {
    name: 'SIP (Systematic Investment Plan)',
    description: 'A SIP is not an investment product, but a method of investing. It allows you to invest a fixed amount of money in mutual funds at regular intervals (e.g., monthly), promoting disciplined investing.',
    pros: [
      'Encourages disciplined saving.',
      'Benefits from rupee cost averaging.',
      'Accessible with small, regular investments.',
    ],
    cons: [
      'Doesn\'t eliminate market risk.',
      'Returns are not guaranteed.',
      'Missing payments can affect long-term goals.',
    ],
    riskLevel: 'Medium',
  },
   {
    name: 'ETFs (Exchange-Traded Funds)',
    description: 'ETFs are like mutual funds but trade like individual stocks on an exchange. They often track a specific index, sector, or commodity, offering diversification with lower fees.',
    pros: [
      'Generally lower expense ratios than mutual funds.',
      'Can be traded throughout the day like stocks.',
      'High transparency of holdings.',
    ],
    cons: [
      'Brokerage commissions may apply when trading.',
      'Prices can deviate from the net asset value.',
      'Can be complex for beginners.',
    ],
    riskLevel: 'Medium',
  },
  {
    name: 'Stocks (Equities)',
    description: 'Buying a stock means you are purchasing a small piece of ownership in a public company. The value of your stock fluctuates based on the company\'s performance and market sentiment.',
    pros: [
      'Potential for high returns.',
      'Ownership in well-known companies.',
      'Dividends can provide regular income.',
    ],
    cons: [
      'High risk; can lose your entire investment.',
      'Requires research and knowledge.',
      'Market volatility can cause sharp price swings.',
    ],
    riskLevel: 'High',
  },
  {
    name: 'Bonds (Fixed Income)',
    description: 'A bond is a loan you make to a corporation or government. In return, they promise to pay you back the loan amount on a specific date, plus periodic interest payments along the way.',
    pros: [
      'Generally lower risk than stocks.',
      'Provides a predictable income stream.',
      'Diversifies a stock-heavy portfolio.',
    ],
    cons: [
      'Lower potential returns than stocks.',
      'Interest rate changes can affect bond prices.',
      'Risk of default if the issuer cannot pay back.',
    ],
    riskLevel: 'Low',
  },
  {
    name: 'Fixed Deposits (FDs)',
    description: 'A Fixed Deposit is a financial instrument provided by banks that offers a fixed interest rate for a specific tenure. It is one of the safest investment options available.',
    pros: [
      'Extremely low risk and guaranteed returns.',
      'Simple and easy to understand.',
      'Flexible tenure options.',
    ],
    cons: [
      'Returns may not beat inflation.',
      'Low liquidity; penalties for early withdrawal.',
      'Interest earned is taxable.',
    ],
    riskLevel: 'Low',
  },
  {
    name: 'Cryptocurrency',
    description: 'Digital or virtual tokens that use cryptography for security. Cryptocurrencies are decentralized and operate on a technology called blockchain. They are known for their high volatility.',
    pros: [
      'Potential for very high returns.',
      'Decentralized, not controlled by any single entity.',
      'Accessible 24/7 globally.',
    ],
    cons: [
      'Extremely high risk and volatility.',
      'Largely unregulated, making them prone to scams.',
      'Complex technology can be difficult to understand.',
    ],
    riskLevel: 'High',
  },
];
