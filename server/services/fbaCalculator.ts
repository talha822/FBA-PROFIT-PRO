// 2025 Amazon FBA Fee Structure - Official rates
export interface FBAFees {
  referralFee: number;
  fbaFulfillmentFee: number;
  monthlyStorageFee: number;
  totalAmazonFees: number;
}

export interface ProductDimensions {
  length: number;
  width: number;
  height: number;
  weight: number;
}

export interface CalculationResult {
  fees: FBAFees;
  sizeTier: string;
  cubicFeet: number;
  netProfit: number;
  profitMargin: number;
  roi: number;
  breakEvenPrice: number;
  totalCosts: number;
}

// 2025 Referral Fee Rates by Category
const REFERRAL_FEES: Record<string, number> = {
  "15": 0.15,        // Electronics, Home & Kitchen, Sports, Toys, etc.
  "8": 0.08,         // Health & Personal Care
  "5": 0.05,         // Apparel under $20
  "17": 0.17,        // Jewelry (17% up to $250, then lower tiers)
  "20": 0.20,        // Amazon Device Accessories
  "3": 0.03,         // Watches over $1,500
  "custom": 0.15     // Default fallback
};

// 2025 FBA Fulfillment Fees - Standard Size
const FBA_FULFILLMENT_FEES = {
  standardSize: {
    small: { baseWeight: 4, baseFee: 3.06, additionalPerOz: 0.39 },
    large: { baseWeight: 12, baseFee: 3.71, additionalPerOz: 0.39 }
  },
  oversizeSmall: { baseWeight: 70, baseFee: 8.26, additionalPerLb: 0.39 },
  oversizeMedium: { baseWeight: 150, baseFee: 13.19, additionalPerLb: 0.39 },
  oversizeLarge: { baseWeight: 150, baseFee: 75.78, additionalPerLb: 0.83 },
  oversizeSpecial: { baseWeight: 150, baseFee: 137.32, additionalPerLb: 0.83 }
};

// 2025 Monthly Storage Fees (per cubic foot)
const MONTHLY_STORAGE_FEES = {
  standardSize: {
    january: 0.87,
    february: 0.87,
    march: 0.87,
    april: 0.87,
    may: 0.87,
    june: 0.87,
    july: 0.87,
    august: 0.87,
    september: 0.87,
    october: 2.40,
    november: 2.40,
    december: 2.40
  },
  oversized: {
    january: 0.58,
    february: 0.58,
    march: 0.58,
    april: 0.58,
    may: 0.58,
    june: 0.58,
    july: 0.58,
    august: 0.58,
    september: 0.58,
    october: 1.40,
    november: 1.40,
    december: 1.40
  }
};

export function calculateSizeTier(dimensions: ProductDimensions): {
  sizeTier: string;
  cubicFeet: number;
  isStandardSize: boolean;
} {
  const { length, width, height, weight } = dimensions;
  const cubicFeet = (length * width * height) / 1728; // Convert cubic inches to cubic feet
  
  // Standard size criteria: longest side ≤ 18", median side ≤ 14", shortest side ≤ 8", weight ≤ 20 lbs
  const sortedDimensions = [length, width, height].sort((a, b) => b - a);
  const [longest, median, shortest] = sortedDimensions;
  
  const isStandardSize = longest <= 18 && median <= 14 && shortest <= 8 && weight <= 20;
  
  if (isStandardSize) {
    return {
      sizeTier: weight <= 4 ? "Standard Size (Small)" : "Standard Size (Large)",
      cubicFeet,
      isStandardSize: true
    };
  }
  
  // Oversize classification
  if (longest <= 60 && median <= 30 && weight <= 70) {
    return { sizeTier: "Oversize (Small)", cubicFeet, isStandardSize: false };
  }
  if (longest <= 108 && weight <= 150) {
    return { sizeTier: "Oversize (Medium)", cubicFeet, isStandardSize: false };
  }
  if (longest <= 108 && weight <= 150) {
    return { sizeTier: "Oversize (Large)", cubicFeet, isStandardSize: false };
  }
  
  return { sizeTier: "Oversize (Special)", cubicFeet, isStandardSize: false };
}

export function calculateReferralFee(sellingPrice: number, category: string): number {
  const rate = REFERRAL_FEES[category] || REFERRAL_FEES["15"];
  return sellingPrice * rate;
}

export function calculateFBAFulfillmentFee(dimensions: ProductDimensions, sizeTier: string): number {
  const { weight } = dimensions;
  
  if (sizeTier.includes("Standard Size")) {
    const isSmall = weight <= 4;
    const feeStructure = isSmall ? FBA_FULFILLMENT_FEES.standardSize.small : FBA_FULFILLMENT_FEES.standardSize.large;
    
    if (weight <= feeStructure.baseWeight) {
      return feeStructure.baseFee;
    }
    
    const additionalWeight = weight - feeStructure.baseWeight;
    const additionalOunces = additionalWeight * 16; // Convert lbs to oz
    return feeStructure.baseFee + (Math.ceil(additionalOunces) * feeStructure.additionalPerOz);
  }
  
  // Oversize fees
  let feeStructure;
  if (sizeTier.includes("Small")) {
    feeStructure = FBA_FULFILLMENT_FEES.oversizeSmall;
  } else if (sizeTier.includes("Medium")) {
    feeStructure = FBA_FULFILLMENT_FEES.oversizeMedium;
  } else if (sizeTier.includes("Large")) {
    feeStructure = FBA_FULFILLMENT_FEES.oversizeLarge;
  } else {
    feeStructure = FBA_FULFILLMENT_FEES.oversizeSpecial;
  }
  
  if (weight <= feeStructure.baseWeight) {
    return feeStructure.baseFee;
  }
  
  const additionalWeight = Math.ceil(weight - feeStructure.baseWeight);
  return feeStructure.baseFee + (additionalWeight * feeStructure.additionalPerLb);
}

export function calculateMonthlyStorageFee(cubicFeet: number, isStandardSize: boolean, month?: number): number {
  const currentMonth = month || new Date().getMonth() + 1;
  const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 
                     'july', 'august', 'september', 'october', 'november', 'december'];
  const monthName = monthNames[currentMonth - 1] as keyof typeof MONTHLY_STORAGE_FEES.standardSize;
  
  const feeStructure = isStandardSize ? MONTHLY_STORAGE_FEES.standardSize : MONTHLY_STORAGE_FEES.oversized;
  return cubicFeet * feeStructure[monthName];
}

export function calculateProfitMetrics(input: {
  sellingPrice: number;
  cogs: number;
  category: string;
  dimensions: ProductDimensions;
  shippingCost?: number;
  adCost?: number;
  prepCost?: number;
  customsCost?: number;
  otherCost?: number;
}): CalculationResult {
  const {
    sellingPrice,
    cogs,
    category,
    dimensions,
    shippingCost = 0,
    adCost = 0,
    prepCost = 0,
    customsCost = 0,
    otherCost = 0
  } = input;

  // Calculate size tier and cubic feet
  const { sizeTier, cubicFeet, isStandardSize } = calculateSizeTier(dimensions);

  // Calculate fees
  const referralFee = calculateReferralFee(sellingPrice, category);
  const fbaFulfillmentFee = calculateFBAFulfillmentFee(dimensions, sizeTier);
  const monthlyStorageFee = calculateMonthlyStorageFee(cubicFeet, isStandardSize);
  const totalAmazonFees = referralFee + fbaFulfillmentFee + monthlyStorageFee;

  // Calculate total costs
  const totalCosts = cogs + totalAmazonFees + shippingCost + adCost + prepCost + customsCost + otherCost;

  // Calculate profit metrics
  const netProfit = sellingPrice - totalCosts;
  const profitMargin = (netProfit / sellingPrice) * 100;
  const roi = cogs > 0 ? (netProfit / cogs) * 100 : 0;
  const breakEvenPrice = totalCosts;

  return {
    fees: {
      referralFee,
      fbaFulfillmentFee,
      monthlyStorageFee,
      totalAmazonFees
    },
    sizeTier,
    cubicFeet,
    netProfit,
    profitMargin,
    roi,
    breakEvenPrice,
    totalCosts
  };
}

export function calculateWhatIf(baseCalculation: CalculationResult, newPrice: number): {
  netProfit: number;
  profitMargin: number;
  roi: number;
  referralFee: number;
} {
  const { fees, totalCosts } = baseCalculation;
  
  // Recalculate referral fee with new price (assuming same category rate)
  const referralFeeRate = fees.referralFee / (totalCosts + baseCalculation.netProfit); // Reverse engineer rate
  const newReferralFee = newPrice * referralFeeRate;
  
  // Adjust total costs with new referral fee
  const adjustedTotalCosts = totalCosts - fees.referralFee + newReferralFee;
  
  const netProfit = newPrice - adjustedTotalCosts;
  const profitMargin = (netProfit / newPrice) * 100;
  const cogs = totalCosts - fees.totalAmazonFees; // Approximate COGS
  const roi = cogs > 0 ? (netProfit / cogs) * 100 : 0;

  return {
    netProfit,
    profitMargin,
    roi,
    referralFee: newReferralFee
  };
}
