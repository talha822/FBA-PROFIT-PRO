import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { ProductInput, CalculationResult, PriceOptimization, WhatIfResult } from "@/types/calculator";

export function useCalculator() {
  const [productInput, setProductInput] = useState<ProductInput>({
    sellingPrice: 29.99,
    cogs: 12.00,
    category: "15",
    marketplace: "US",
    length: 10,
    width: 8,
    height: 3,
    weight: 1.5,
    shippingCost: 2.50,
    adCost: 1.25,
    prepCost: 0.50,
    customsCost: 0,
    otherCost: 0,
  });

  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
  const [whatIfPrice, setWhatIfPrice] = useState<number>(30);
  const [whatIfResult, setWhatIfResult] = useState<WhatIfResult | null>(null);

  // Main calculation mutation
  const calculationMutation = useMutation({
    mutationFn: async (input: ProductInput) => {
      const response = await apiRequest("POST", "/api/calculate", input);
      return response.json();
    },
    onSuccess: (result: CalculationResult) => {
      setCalculationResult(result);
    },
  });

  // What-if analysis mutation
  const whatIfMutation = useMutation({
    mutationFn: async ({ baseCalculation, newPrice }: { baseCalculation: CalculationResult; newPrice: number }) => {
      const response = await apiRequest("POST", "/api/what-if", { baseCalculation, newPrice });
      return response.json();
    },
    onSuccess: (result: WhatIfResult) => {
      setWhatIfResult(result);
    },
  });

  // AI price optimization mutation
  const optimizationMutation = useMutation({
    mutationFn: async (data: { calculationData: ProductInput; targetROI?: number; competitorPrices?: number[] }) => {
      const response = await apiRequest("POST", "/api/optimize-price", data);
      return response.json();
    },
  });

  // Save calculation mutation
  const saveCalculationMutation = useMutation({
    mutationFn: async (data: ProductInput) => {
      const response = await apiRequest("POST", "/api/calculations", data);
      return response.json();
    },
  });

  // Auto-calculate when inputs change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      calculationMutation.mutate(productInput);
    }, 300); // Debounce calculations

    return () => clearTimeout(timeoutId);
  }, [productInput]);

  // Update what-if analysis when price changes
  useEffect(() => {
    if (calculationResult) {
      whatIfMutation.mutate({ baseCalculation: calculationResult, newPrice: whatIfPrice });
    }
  }, [whatIfPrice, calculationResult]);

  const updateInput = (field: keyof ProductInput, value: number | string) => {
    setProductInput(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateMultipleInputs = (updates: Partial<ProductInput>) => {
    setProductInput(prev => ({
      ...prev,
      ...updates
    }));
  };

  const updateWhatIfPrice = (price: number) => {
    setWhatIfPrice(price);
  };

  const optimizePrice = (targetROI?: number, competitorPrices?: number[]) => {
    return optimizationMutation.mutateAsync({
      calculationData: productInput,
      targetROI,
      competitorPrices
    });
  };

  const saveCalculation = () => {
    return saveCalculationMutation.mutateAsync(productInput);
  };

  return {
    productInput,
    calculationResult,
    whatIfPrice,
    whatIfResult,
    updateInput,
    updateMultipleInputs,
    updateWhatIfPrice,
    optimizePrice,
    saveCalculation,
    isCalculating: calculationMutation.isPending,
    isOptimizing: optimizationMutation.isPending,
    isSaving: saveCalculationMutation.isPending,
    optimizationData: optimizationMutation.data as PriceOptimization | undefined,
    calculationError: calculationMutation.error,
    optimizationError: optimizationMutation.error,
  };
}
