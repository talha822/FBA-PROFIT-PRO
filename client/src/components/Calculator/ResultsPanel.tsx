import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ProfitChart } from "./ProfitChart";
import type { CalculationResult, WhatIfResult, ProductInput } from "@/types/calculator";
import { getCurrencySymbol } from "@/types/calculator";

interface ResultsPanelProps {
  calculationResult: CalculationResult | null;
  whatIfPrice: number;
  whatIfResult: WhatIfResult | null;
  updateWhatIfPrice: (price: number) => void;
  isCalculating: boolean;
  marketplace: string;
}

export function ResultsPanel({ 
  calculationResult, 
  whatIfPrice, 
  whatIfResult, 
  updateWhatIfPrice, 
  isCalculating,
  marketplace 
}: ResultsPanelProps) {
  
  const currencySymbol = getCurrencySymbol(marketplace);
  
  if (!calculationResult) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-muted-foreground">
                {isCalculating ? "Calculating..." : "Enter product details to see results"}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatCurrency = (amount: number) => `${currencySymbol}${amount.toFixed(2)}`;
  const formatPercentage = (percent: number) => `${percent.toFixed(1)}%`;

  const projectionData = [
    { units: 100, revenue: calculationResult.netProfit * 100 + calculationResult.totalCosts * 100 },
    { units: 500, revenue: calculationResult.netProfit * 500 + calculationResult.totalCosts * 500 },
    { units: 1000, revenue: calculationResult.netProfit * 1000 + calculationResult.totalCosts * 1000 },
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <Card data-testid="profit-analysis-card">
        <CardHeader>
          <CardTitle>Profit Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20">
              <div className="text-sm text-muted-foreground">Net Profit</div>
              <div className="text-2xl font-bold text-accent" data-testid="text-net-profit">
                {formatCurrency(calculationResult.netProfit)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">per unit</div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Profit Margin</div>
              <div className="text-2xl font-bold" data-testid="text-profit-margin">
                {formatPercentage(calculationResult.profitMargin)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">of selling price</div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">ROI</div>
              <div className="text-2xl font-bold" data-testid="text-roi">
                {formatPercentage(calculationResult.roi)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">return on investment</div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Break-even Price</div>
              <div className="text-2xl font-bold" data-testid="text-break-even">
                {formatCurrency(calculationResult.breakEvenPrice)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">minimum to profit</div>
            </div>
          </div>
          
          {/* Fee Breakdown */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Cost Breakdown</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">Amazon Referral Fee</span>
                <span className="font-medium" data-testid="text-referral-fee">
                  {formatCurrency(calculationResult.fees.referralFee)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">FBA Fulfillment Fee</span>
                <span className="font-medium" data-testid="text-fba-fee">
                  {formatCurrency(calculationResult.fees.fbaFulfillmentFee)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">Monthly Storage Fee</span>
                <span className="font-medium" data-testid="text-storage-fee">
                  {formatCurrency(calculationResult.fees.monthlyStorageFee)}
                </span>
              </div>
              <div className="border-t border-border pt-2 mt-2">
                <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                  <span className="text-base font-bold">Total Costs</span>
                  <span className="text-lg font-bold" data-testid="text-total-costs">
                    {formatCurrency(calculationResult.totalCosts)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What-If Analysis */}
      <Card data-testid="what-if-card">
        <CardHeader>
          <CardTitle>What-If Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium min-w-[120px]">Test Price:</span>
              <Slider
                value={[whatIfPrice]}
                onValueChange={(value) => updateWhatIfPrice(value[0])}
                max={100}
                min={10}
                step={0.50}
                className="flex-1"
                data-testid="slider-what-if-price"
              />
              <span className="text-lg font-bold min-w-[80px]" data-testid="text-what-if-price">
                {formatCurrency(whatIfPrice)}
              </span>
            </div>
            
            {whatIfResult && (
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground">Profit</div>
                  <div className="text-lg font-bold text-accent" data-testid="text-what-if-profit">
                    {formatCurrency(whatIfResult.netProfit)}
                  </div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground">Margin</div>
                  <div className="text-lg font-bold" data-testid="text-what-if-margin">
                    {formatPercentage(whatIfResult.profitMargin)}
                  </div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground">ROI</div>
                  <div className="text-lg font-bold" data-testid="text-what-if-roi">
                    {formatPercentage(whatIfResult.roi)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Profit Projections */}
      <Card data-testid="profit-projections-card">
        <CardHeader>
          <CardTitle>Profit Projections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground">Units Sold</th>
                  <th className="text-right py-2 text-muted-foreground">Revenue</th>
                  <th className="text-right py-2 text-muted-foreground">Total Costs</th>
                  <th className="text-right py-2 text-muted-foreground">Net Profit</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                {projectionData.map((row) => (
                  <tr key={row.units} className="border-b border-border/50">
                    <td className="py-2 font-medium" data-testid={`text-units-${row.units}`}>
                      {row.units}
                    </td>
                    <td className="text-right py-2" data-testid={`text-revenue-${row.units}`}>
                      {formatCurrency(row.revenue)}
                    </td>
                    <td className="text-right py-2" data-testid={`text-costs-${row.units}`}>
                      {formatCurrency(calculationResult.totalCosts * row.units)}
                    </td>
                    <td className="text-right py-2 font-bold text-accent" data-testid={`text-profit-${row.units}`}>
                      {formatCurrency(calculationResult.netProfit * row.units)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Profit Chart */}
      <Card data-testid="profit-chart-card">
        <CardHeader>
          <CardTitle>Profit vs Price Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <ProfitChart calculationResult={calculationResult} />
        </CardContent>
      </Card>
    </div>
  );
}
