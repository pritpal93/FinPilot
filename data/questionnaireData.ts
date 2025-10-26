import type { Question } from '../types';

export const questionnaireData: Question[] = [
  {
    text: "You've just received a large, unexpected sum of money. What's your first instinct?",
    options: [
      { text: "Protect it. I'd put it in a high-yield savings account.", score: 1 },
      { text: "Balance it. A mix of safe and some growth investments.", score: 3 },
      { text: "Grow it. I'd invest most of it in the stock market for higher returns.", score: 5 },
    ],
  },
  {
    text: "Imagine your investment portfolio loses 20% of its value in a single month. How do you react?",
    options: [
      { text: "Sell to prevent further losses. I'm very uncomfortable with downturns.", score: 1 },
      { text: "Hold and wait for it to recover. I'm concerned but can tolerate some risk.", score: 3 },
      { text: "Buy more. I see it as a great opportunity to invest at a lower price.", score: 5 },
    ],
  },
  {
    text: "Which of these investment outcomes would you be most comfortable with?",
    options: [
      { text: "A small but guaranteed return, with very little chance of losing money.", score: 1 },
      { text: "A moderate return, with a possibility of some short-term losses.", score: 3 },
      { text: "A high potential return, even if it means accepting the risk of significant losses.", score: 5 },
    ],
  },
    {
    text: "How familiar are you with investing and financial markets?",
    options: [
      { text: "Beginner. I'm just starting to learn the basics.", score: 2 },
      { text: "Intermediate. I understand the main concepts like stocks and bonds.", score: 3 },
      { text: "Advanced. I'm comfortable with complex investment strategies.", score: 4 },
    ],
  },
];

export const getRiskProfile = (score: number): { name: string; level: 'Low' | 'Medium' | 'High' } => {
  if (score <= 8) {
    return { name: 'Conservative', level: 'Low' };
  }
  if (score <= 14) {
    return { name: 'Moderate', level: 'Medium' };
  }
  return { name: 'Aggressive', level: 'High' };
};
