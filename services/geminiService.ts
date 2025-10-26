import { GoogleGenAI, Type } from "@google/genai";
import type { UserData, AdviceResponse, EconomicDataPoint, InvestmentInsight, GroundingSource } from '../types';

const getFinancialAdvice = async (userData: UserData): Promise<AdviceResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const adviceSchema = {
    type: Type.OBJECT,
    properties: {
      disclaimer: {
        type: Type.STRING,
        description: "A standard disclaimer that this is AI-generated advice for informational purposes and not a substitute for a professional financial advisor. Users should consult with a certified financial planner before making any investment decisions."
      },
      summary: {
        type: Type.STRING,
        description: `A brief, encouraging summary of the investment strategy tailored to the user's profile. Mention their risk tolerance: ${userData.riskTolerance}.`
      },
      suggestions: {
        type: Type.ARRAY,
        description: "A list of 3 to 4 diverse investment suggestions.",
        items: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "The specific name of the investment vehicle (e.g., 'S&P 500 Index Fund ETF', 'High-Yield Savings Account', 'Blue-Chip Stocks')."
            },
            type: {
              type: Type.STRING,
              description: "The general category of the investment (e.g., 'ETFs', 'Fixed Income', 'Equities', 'Real Estate')."
            },
            description: {
              type: Type.STRING,
              description: "A detailed explanation of why this investment is suitable for the user, explaining the pros and cons in simple terms."
            },
            riskLevel: {
              type: Type.STRING,
              description: "The risk level of this investment, must be one of: 'Low', 'Medium', 'High'."
            },
            allocationPercentage: {
              type: Type.NUMBER,
              description: "The recommended percentage of the total investment amount to allocate to this option. The sum of all allocation percentages should be 100."
            }
          },
          required: ['name', 'type', 'description', 'riskLevel', 'allocationPercentage']
        }
      }
    },
    required: ['disclaimer', 'summary', 'suggestions']
  };

  const prompt = `
    Analyze the following user profile and provide personalized investment advice suitable for a beginner.

    User Profile:
    - Age: ${userData.age}
    - Annual Income: ${userData.annualIncome.toLocaleString()} (${userData.currency})
    - Amount to Invest: ${userData.investmentAmount.toLocaleString()} (${userData.currency})
    - Investment Horizon: ${userData.investmentHorizon} years
    - Stated Risk Tolerance: ${userData.riskTolerance}
    - Expressed Investment Interests: ${userData.investmentInterests && userData.investmentInterests.length > 0 ? userData.investmentInterests.join(', ') : 'None specified'}

    Based on this profile, generate a diversified investment portfolio. Explain each suggestion clearly, outlining its benefits and risks in a way that someone new to investing can understand. Ensure the total allocation equals 100%.
    
    If the user has expressed specific investment interests, you should prioritize including suggestions from those categories. However, these suggestions MUST align with the user's overall risk profile and financial goals. For example, do not suggest a high allocation to a risky asset like 'Crypto' for a user with 'Low' risk tolerance. The primary goal remains to create a sensible, diversified, and risk-appropriate plan.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: adviceSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    // It's already an object because of responseMimeType and responseSchema
    return JSON.parse(jsonText) as AdviceResponse;
  } catch (error) {
    console.error("Error fetching financial advice:", error);
    throw new Error("Failed to get a response from the AI. Please check your API key and try again.");
  }
};

const getEconomicTrendAnalysis = async (topic: string, data: EconomicDataPoint[]): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const dataString = data.map(d => `${d.date}: ${d.value.toFixed(2)}%`).join('\n');

  const prompt = `
    Analyze the following time-series data for the ${topic}.
    The data is provided as a list of dates and percentage values:
    ${dataString}

    Based on this data, provide a concise analysis for a beginner investor. Structure your response into exactly three sections separated by '###'. Do not include the section titles in your response, just the content for each section.

    Section 1 content: A bulleted list (using '*') of the key trends in the data (e.g., periods of sharp increase, decrease, or stability).
    Section 2 content: A brief paragraph explaining the potential real-world causes for these major trends.
    Section 3 content: A paragraph explaining the potential impact of these trends on a personal investment portfolio (e.g., on stocks, bonds, savings).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching economic analysis:", error);
    throw new Error("Failed to get an analysis from the AI. Please try again.");
  }
};

const getInvestmentInsights = async (): Promise<{ insights: InvestmentInsight[]; sources: GroundingSource[] }> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const insightsSchema = {
    type: Type.OBJECT,
    properties: {
      insights: {
        type: Type.ARRAY,
        description: "A list of 4 diverse and timely investment insights.",
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy and descriptive title for the insight." },
            summary: { type: Type.STRING, description: "A brief, 2-3 sentence summary of the insight." },
            category: { type: Type.STRING, description: "A category like 'Market Trend', 'Tech Spotlight', 'Economic Indicator', or 'Investing 101'." },
            content: { type: Type.STRING, description: "The main body of the insight, 2-3 paragraphs long in markdown format, explaining the topic in a beginner-friendly way." },
          },
          required: ['title', 'summary', 'category', 'content']
        }
      }
    },
    required: ['insights']
  };

  const firstPrompt = `
    Generate 4 diverse and timely investment insights for a beginner to intermediate investor.
    The topics should be relevant to the current market environment. For each insight, provide a title, a short summary (2-3 sentences), a relevant category, and a main content body (2-3 paragraphs) as a well-structured markdown.
    Ensure the content is engaging, educational, and easy to understand.
  `;

  try {
    // Step 1: Generate grounded, text-based insights
    const groundedResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: firstPrompt,
      config: {
        tools: [{googleSearch: {}}],
        temperature: 0.7,
      },
    });

    const groundedText = groundedResponse.text.trim();
    const sources = groundedResponse.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    if (!groundedText) {
      throw new Error("The AI returned an empty response for insights.");
    }

    const secondPrompt = `
      Based on the following text which contains investment insights, please format it into a valid JSON object that strictly adheres to the provided schema. Ensure all fields in the schema are populated from the text.

      Text to format:
      ---
      ${groundedText}
      ---
    `;

    // Step 2: Structure the text into JSON
    const structuredResponse = await ai.models.generateContent({
      model: "gemini-2.5-pro", // Using Pro for better schema adherence
      contents: secondPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: insightsSchema,
        temperature: 0.1,
      },
    });

    const jsonText = structuredResponse.text.trim();
    const parsed = JSON.parse(jsonText);
    
    return {
      insights: parsed.insights as InvestmentInsight[],
      sources: sources as GroundingSource[]
    };
  } catch (error) {
    console.error("Error fetching investment insights:", error);
    throw new Error("Failed to get insights from the AI. Please try again later.");
  }
};


export { getFinancialAdvice, getEconomicTrendAnalysis, getInvestmentInsights };