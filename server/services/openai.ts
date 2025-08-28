import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface PriceOptimizationResult {
  optimalPrice: number;
  reasoning: string;
  confidence: number;
  projectedROI: number;
  competitorAnalysis: string;
  recommendations: string[];
}

export async function optimizePrice(params: {
  currentPrice: number;
  cogs: number;
  totalFees: number;
  targetROI?: number;
  category: string;
  marketplace: string;
  competitorPrices?: number[];
}): Promise<PriceOptimizationResult> {
  try {
    const prompt = `
    You are an AI pricing expert for Amazon FBA sellers. Analyze the following product data and provide pricing optimization recommendations.

    Product Data:
    - Current Price: $${params.currentPrice}
    - Cost of Goods: $${params.cogs}
    - Total Amazon Fees: $${params.totalFees}
    - Target ROI: ${params.targetROI || 30}%
    - Category: ${params.category}
    - Marketplace: ${params.marketplace}
    - Competitor Prices: ${params.competitorPrices ? params.competitorPrices.map(p => `$${p}`).join(', ') : 'Not provided'}

    Provide a comprehensive pricing analysis with the following JSON structure:
    {
      "optimalPrice": number,
      "reasoning": "string explaining the pricing logic",
      "confidence": number (0-1 scale),
      "projectedROI": number,
      "competitorAnalysis": "string analyzing competitor positioning",
      "recommendations": ["array", "of", "actionable", "recommendations"]
    }

    Consider:
    - Profit margins and ROI targets
    - Competitive positioning
    - Market demand elasticity
    - Amazon's Buy Box requirements
    - Category-specific pricing strategies
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert Amazon FBA pricing strategist. Provide data-driven pricing recommendations based on market analysis and profitability metrics."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      optimalPrice: Number(result.optimalPrice) || params.currentPrice,
      reasoning: result.reasoning || "Unable to generate pricing analysis",
      confidence: Math.max(0, Math.min(1, Number(result.confidence) || 0.5)),
      projectedROI: Number(result.projectedROI) || 0,
      competitorAnalysis: result.competitorAnalysis || "No competitor analysis available",
      recommendations: Array.isArray(result.recommendations) ? result.recommendations : []
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to generate price optimization: " + (error as Error).message);
  }
}

export async function analyzeMarketTrends(params: {
  category: string;
  marketplace: string;
  priceRange: { min: number; max: number };
}): Promise<{
  trends: string;
  recommendations: string[];
  seasonality: string;
}> {
  try {
    const prompt = `
    Analyze current market trends for Amazon FBA selling in the following context:
    
    - Category: ${params.category}
    - Marketplace: ${params.marketplace}
    - Price Range: $${params.priceRange.min} - $${params.priceRange.max}
    
    Provide market insights in JSON format:
    {
      "trends": "Current market trends and demand patterns",
      "recommendations": ["strategic", "recommendations", "for", "sellers"],
      "seasonality": "Seasonal considerations and timing advice"
    }
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a market research analyst specializing in Amazon marketplace trends and e-commerce insights."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      trends: result.trends || "No trend data available",
      recommendations: Array.isArray(result.recommendations) ? result.recommendations : [],
      seasonality: result.seasonality || "No seasonality data available"
    };
  } catch (error) {
    console.error("Market analysis error:", error);
    throw new Error("Failed to analyze market trends: " + (error as Error).message);
  }
}
