export interface ProductInput {
  sellingPrice: number;
  cogs: number;
  category: string;
  marketplace: string;
  length: number;
  width: number;
  height: number;
  weight: number;
  shippingCost: number;
  adCost: number;
  prepCost: number;
  customsCost: number;
  otherCost: number;
}

export interface CalculationResult {
  fees: {
    referralFee: number;
    fbaFulfillmentFee: number;
    monthlyStorageFee: number;
    totalAmazonFees: number;
  };
  sizeTier: string;
  cubicFeet: number;
  netProfit: number;
  profitMargin: number;
  roi: number;
  breakEvenPrice: number;
  totalCosts: number;
}

export interface PriceOptimization {
  optimalPrice: number;
  reasoning: string;
  confidence: number;
  projectedROI: number;
  competitorAnalysis: string;
  recommendations: string[];
}

export interface WhatIfResult {
  netProfit: number;
  profitMargin: number;
  roi: number;
  referralFee: number;
}

export interface MarketTrends {
  trends: string;
  recommendations: string[];
  seasonality: string;
}

export const CATEGORY_OPTIONS = [
  { value: "15", label: "Electronics (15%)" },
  { value: "15", label: "Home & Kitchen (15%)" },
  { value: "15", label: "Sports & Outdoors (15%)" },
  { value: "15", label: "Toys & Games (15%)" },
  { value: "8", label: "Health & Personal Care (8%)" },
  { value: "5", label: "Apparel under $20 (5%)" },
  { value: "17", label: "Jewelry (17%)" },
  { value: "15", label: "Books (15%)" },
];

export const MARKETPLACE_OPTIONS = [
  { value: "US", label: "🇺🇸 United States", currency: "$" },
  { value: "UK", label: "🇬🇧 United Kingdom", currency: "£" },
  { value: "DE", label: "🇩🇪 Germany", currency: "€" },
  { value: "CA", label: "🇨🇦 Canada", currency: "C$" },
  { value: "JP", label: "🇯🇵 Japan", currency: "¥" },
  { value: "IN", label: "🇮🇳 India", currency: "₹" },
  { value: "UAE", label: "🇦🇪 United Arab Emirates", currency: "د.إ" },
  { value: "KSA", label: "🇸🇦 Saudi Arabia", currency: "ر.س" },
];

export const getCurrencySymbol = (marketplace: string): string => {
  const option = MARKETPLACE_OPTIONS.find(opt => opt.value === marketplace);
  return option?.currency || "$";
};
