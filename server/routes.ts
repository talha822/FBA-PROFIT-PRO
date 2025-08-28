import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { calculationInputSchema, priceOptimizationSchema } from "@shared/schema";
import { calculateProfitMetrics, calculateWhatIf } from "./services/fbaCalculator";
import { optimizePrice, analyzeMarketTrends } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Calculate FBA profits
  app.post("/api/calculate", async (req, res) => {
    try {
      const validatedInput = calculationInputSchema.parse(req.body);
      
      const result = calculateProfitMetrics({
        sellingPrice: validatedInput.sellingPrice,
        cogs: validatedInput.cogs,
        category: validatedInput.category,
        dimensions: {
          length: validatedInput.length,
          width: validatedInput.width,
          height: validatedInput.height,
          weight: validatedInput.weight
        },
        shippingCost: validatedInput.shippingCost,
        adCost: validatedInput.adCost,
        prepCost: validatedInput.prepCost,
        customsCost: validatedInput.customsCost,
        otherCost: validatedInput.otherCost
      });

      res.json(result);
    } catch (error) {
      console.error("Calculation error:", error);
      res.status(400).json({ 
        error: "Invalid input data", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  // What-if price analysis
  app.post("/api/what-if", async (req, res) => {
    try {
      const { baseCalculation, newPrice } = req.body;
      
      if (!baseCalculation || typeof newPrice !== 'number') {
        return res.status(400).json({ error: "Missing required parameters" });
      }

      const result = calculateWhatIf(baseCalculation, newPrice);
      res.json(result);
    } catch (error) {
      console.error("What-if analysis error:", error);
      res.status(400).json({ 
        error: "What-if analysis failed", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  // AI price optimization
  app.post("/api/optimize-price", async (req, res) => {
    try {
      const { calculationData, targetROI = 30, competitorPrices } = req.body;
      
      if (!calculationData) {
        return res.status(400).json({ error: "Calculation data required" });
      }

      // Calculate current metrics to get total fees
      const currentMetrics = calculateProfitMetrics(calculationData);

      const optimization = await optimizePrice({
        currentPrice: calculationData.sellingPrice,
        cogs: calculationData.cogs,
        totalFees: currentMetrics.fees.totalAmazonFees,
        targetROI,
        category: calculationData.category,
        marketplace: calculationData.marketplace || "US",
        competitorPrices
      });

      res.json(optimization);
    } catch (error) {
      console.error("Price optimization error:", error);
      res.status(500).json({ 
        error: "Price optimization failed", 
        message: error instanceof Error ? error.message : "AI service unavailable" 
      });
    }
  });

  // Market trends analysis
  app.post("/api/market-trends", async (req, res) => {
    try {
      const { category, marketplace = "US", priceRange } = req.body;
      
      if (!category) {
        return res.status(400).json({ error: "Category is required" });
      }

      const trends = await analyzeMarketTrends({
        category,
        marketplace,
        priceRange: priceRange || { min: 10, max: 100 }
      });

      res.json(trends);
    } catch (error) {
      console.error("Market trends error:", error);
      res.status(500).json({ 
        error: "Market analysis failed", 
        message: error instanceof Error ? error.message : "AI service unavailable" 
      });
    }
  });

  // Save calculation
  app.post("/api/calculations", async (req, res) => {
    try {
      const calculationData = req.body;
      
      // Calculate metrics before saving
      const metrics = calculateProfitMetrics(calculationData);
      
      const calculation = await storage.createCalculation({
        ...calculationData,
        netProfit: metrics.netProfit,
        profitMargin: metrics.profitMargin,
        roi: metrics.roi
      });

      res.json(calculation);
    } catch (error) {
      console.error("Save calculation error:", error);
      res.status(400).json({ 
        error: "Failed to save calculation", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  // Get user calculations
  app.get("/api/calculations/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const calculations = await storage.getUserCalculations(userId);
      res.json(calculations);
    } catch (error) {
      console.error("Get calculations error:", error);
      res.status(500).json({ 
        error: "Failed to retrieve calculations", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
