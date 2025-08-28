import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import type { ProductInput } from "@/types/calculator";
import { CATEGORY_OPTIONS, MARKETPLACE_OPTIONS, getCurrencySymbol } from "@/types/calculator";

interface InputPanelProps {
  productInput: ProductInput;
  updateInput: (field: keyof ProductInput, value: number | string) => void;
  optimizePrice: (targetROI?: number) => Promise<any>;
  isOptimizing: boolean;
  optimizationData?: any;
}

export function InputPanel({ 
  productInput, 
  updateInput, 
  optimizePrice, 
  isOptimizing, 
  optimizationData 
}: InputPanelProps) {
  
  const currencySymbol = getCurrencySymbol(productInput.marketplace);
  
  const handleOptimizeClick = () => {
    optimizePrice(30); // Default 30% ROI target
  };

  const sizeTier = () => {
    const { length, width, height, weight } = productInput;
    const sortedDimensions = [length, width, height].sort((a, b) => b - a);
    const [longest, median, shortest] = sortedDimensions;
    
    const isStandardSize = longest <= 18 && median <= 14 && shortest <= 8 && weight <= 20;
    return isStandardSize ? "Standard Size" : "Oversize";
  };

  const cubicFeet = () => {
    const { length, width, height } = productInput;
    return ((length * width * height) / 1728).toFixed(3);
  };

  return (
    <div className="space-y-6">
      <Card data-testid="product-details-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Details</CardTitle>
            <Select value={productInput.marketplace} onValueChange={(value) => updateInput("marketplace", value)}>
              <SelectTrigger className="w-48" data-testid="select-marketplace">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MARKETPLACE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="selling-price">Selling Price ({currencySymbol})</Label>
              <Input
                id="selling-price"
                type="number"
                placeholder="29.99"
                value={productInput.sellingPrice}
                onChange={(e) => updateInput("sellingPrice", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-selling-price"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cogs">Cost of Goods ({currencySymbol})</Label>
              <Input
                id="cogs"
                type="number"
                placeholder="12.00"
                value={productInput.cogs}
                onChange={(e) => updateInput("cogs", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-cogs"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={productInput.category} onValueChange={(value) => updateInput("category", value)}>
                <SelectTrigger data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((option, index) => (
                    <SelectItem key={index} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="shipping">Shipping to Amazon ({currencySymbol})</Label>
              <Input
                id="shipping"
                type="number"
                placeholder="2.50"
                value={productInput.shippingCost}
                onChange={(e) => updateInput("shippingCost", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-shipping"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="dimensions-card">
        <CardHeader>
          <CardTitle>Product Dimensions & Weight</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="length">Length (in)</Label>
              <Input
                id="length"
                type="number"
                placeholder="10"
                value={productInput.length}
                onChange={(e) => updateInput("length", parseFloat(e.target.value) || 0)}
                step="0.1"
                min="0"
                data-testid="input-length"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="width">Width (in)</Label>
              <Input
                id="width"
                type="number"
                placeholder="8"
                value={productInput.width}
                onChange={(e) => updateInput("width", parseFloat(e.target.value) || 0)}
                step="0.1"
                min="0"
                data-testid="input-width"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Height (in)</Label>
              <Input
                id="height"
                type="number"
                placeholder="3"
                value={productInput.height}
                onChange={(e) => updateInput("height", parseFloat(e.target.value) || 0)}
                step="0.1"
                min="0"
                data-testid="input-height"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (lbs)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="1.5"
                value={productInput.weight}
                onChange={(e) => updateInput("weight", parseFloat(e.target.value) || 0)}
                step="0.1"
                min="0"
                data-testid="input-weight"
              />
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Size Tier:</span>
              <span className="font-medium" data-testid="text-size-tier">{sizeTier()}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-muted-foreground">Cubic Feet:</span>
              <span className="font-medium" data-testid="text-cubic-feet">{cubicFeet()} ft³</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="additional-costs-card">
        <CardHeader>
          <CardTitle>Additional Costs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ad-cost">Advertising Cost/Unit ({currencySymbol})</Label>
              <Input
                id="ad-cost"
                type="number"
                placeholder="1.25"
                value={productInput.adCost}
                onChange={(e) => updateInput("adCost", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-ad-cost"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prep-cost">Prep/Packaging ({currencySymbol})</Label>
              <Input
                id="prep-cost"
                type="number"
                placeholder="0.50"
                value={productInput.prepCost}
                onChange={(e) => updateInput("prepCost", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-prep-cost"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customs-cost">Customs/Duties ({currencySymbol})</Label>
              <Input
                id="customs-cost"
                type="number"
                placeholder="0.00"
                value={productInput.customsCost}
                onChange={(e) => updateInput("customsCost", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-customs-cost"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="other-cost">Other Costs ({currencySymbol})</Label>
              <Input
                id="other-cost"
                type="number"
                placeholder="0.00"
                value={productInput.otherCost}
                onChange={(e) => updateInput("otherCost", parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                data-testid="input-other-cost"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-primary/5 to-accent/5" data-testid="ai-optimization-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-primary-foreground" />
              </div>
              <span>AI Price Optimization</span>
            </CardTitle>
            <Button 
              onClick={handleOptimizeClick} 
              disabled={isOptimizing}
              data-testid="button-optimize"
            >
              {isOptimizing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze"
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {optimizationData ? (
            <div className="space-y-3">
              <div className="p-3 bg-background rounded-lg border-l-4 border-accent">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Optimal Price:</span>
                  <span className="text-lg font-bold text-accent" data-testid="text-optimal-price">
                    {currencySymbol}{optimizationData.optimalPrice?.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1" data-testid="text-optimization-reasoning">
                  {optimizationData.reasoning}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-background rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Projected ROI</div>
                  <div className="text-lg font-bold" data-testid="text-projected-roi">
                    {optimizationData.projectedROI?.toFixed(1)}%
                  </div>
                </div>
                <div className="p-3 bg-background rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Confidence</div>
                  <div className="text-lg font-bold" data-testid="text-confidence">
                    {(optimizationData.confidence * 100)?.toFixed(0)}%
                  </div>
                </div>
              </div>

              {optimizationData.recommendations && optimizationData.recommendations.length > 0 && (
                <div className="mt-3">
                  <h4 className="text-sm font-medium mb-2">AI Recommendations:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {optimizationData.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start space-x-1">
                        <span>•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-muted-foreground text-sm">
                Click "Analyze" to get AI-powered pricing recommendations
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
