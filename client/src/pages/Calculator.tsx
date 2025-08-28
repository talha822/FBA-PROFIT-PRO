import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { InputPanel } from "@/components/Calculator/InputPanel";
import { ResultsPanel } from "@/components/Calculator/ResultsPanel";
import { ProductSearch } from "@/components/Calculator/ProductSearch";
import { useCalculator } from "@/hooks/useCalculator";
import { useToast } from "@/hooks/use-toast";
import { Sun, Moon, Download, FileText, BookMarked, Sparkles } from "lucide-react";

export default function Calculator() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const {
    productInput,
    calculationResult,
    whatIfPrice,
    whatIfResult,
    updateInput,
    updateMultipleInputs,
    updateWhatIfPrice,
    optimizePrice,
    saveCalculation,
    isCalculating,
    isOptimizing,
    isSaving,
    optimizationData,
    calculationError,
    optimizationError,
  } = useCalculator();

  const handleExportExcel = () => {
    toast({
      title: "Export to Excel",
      description: "Feature coming soon! Excel export will be available in the next update.",
    });
  };

  const handleExportPDF = () => {
    toast({
      title: "Export to PDF",
      description: "Feature coming soon! PDF export will be available in the next update.",
    });
  };

  const handleSaveCalculation = async () => {
    try {
      await saveCalculation();
      toast({
        title: "Calculation Saved",
        description: "Your FBA calculation has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save calculation. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleProductSelect = (productData: any) => {
    updateMultipleInputs(productData);
    toast({
      title: "Product Details Loaded",
      description: "Calculator has been populated with Amazon product data. You can adjust the values as needed.",
    });
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">A</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold" data-testid="text-app-title">FBA Profit Calculator</h1>
                  <p className="text-xs text-muted-foreground">AI-Powered • 2025 Edition</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <span>Real-time calculations</span>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
              
              <Button onClick={handleExportExcel} data-testid="button-export-results">
                Export Results
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Product Search */}
        <ProductSearch 
          onProductSelect={handleProductSelect}
          currentMarketplace={productInput.marketplace}
        />
        
        {/* Error Messages */}
        {calculationError && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-destructive text-sm">
              Calculation Error: {calculationError.message}
            </p>
          </div>
        )}
        
        {optimizationError && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-destructive text-sm">
              AI Optimization Error: {optimizationError.message}
            </p>
          </div>
        )}

        {/* Main Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            productInput={productInput}
            updateInput={updateInput}
            optimizePrice={optimizePrice}
            isOptimizing={isOptimizing}
            optimizationData={optimizationData}
          />
          
          <ResultsPanel
            calculationResult={calculationResult}
            whatIfPrice={whatIfPrice}
            whatIfResult={whatIfResult}
            updateWhatIfPrice={updateWhatIfPrice}
            isCalculating={isCalculating}
            marketplace={productInput.marketplace}
          />
        </div>

        {/* Action Bar */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center" data-testid="action-bar">
          <Button 
            onClick={handleExportExcel} 
            className="flex items-center space-x-2"
            data-testid="button-export-excel"
          >
            <Download className="w-5 h-5" />
            <span>Export to Excel</span>
          </Button>
          
          <Button 
            variant="secondary" 
            onClick={handleExportPDF}
            className="flex items-center space-x-2"
            data-testid="button-export-pdf"
          >
            <FileText className="w-5 h-5" />
            <span>Save as PDF</span>
          </Button>
          
          <Button
            onClick={handleSaveCalculation}
            disabled={isSaving}
            className="bg-gradient-to-r from-accent to-primary hover:opacity-90 flex items-center space-x-2"
            data-testid="button-save-calculation"
          >
            <BookMarked className="w-5 h-5" />
            <span>{isSaving ? "Saving..." : "Save Calculation"}</span>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">About This Calculator</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This AI-powered FBA calculator uses the latest 2025 Amazon fee structures to provide 
                accurate profit calculations for sellers across all marketplaces.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Key Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time profit calculations</li>
                <li>• AI-powered price optimization</li>
                <li>• Multi-marketplace support</li>
                <li>• What-if analysis tools</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Accuracy Notice</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Calculations are based on Amazon's official 2025 fee structure. Actual fees may vary. 
                Always verify with Amazon Seller Central for the most current information.
              </p>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 FBA Profit Calculator. Built with real Amazon fee data for professional sellers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
