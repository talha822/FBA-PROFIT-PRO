import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Package, Loader2 } from "lucide-react";
import { MARKETPLACE_OPTIONS, getCurrencySymbol } from "@/types/calculator";
import type { ProductInput } from "@/types/calculator";

interface ProductSearchProps {
  onProductSelect: (productData: Partial<ProductInput>) => void;
  currentMarketplace: string;
}

interface SearchResult {
  asin: string;
  title: string;
  category: string;
  price: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
    weight: number;
  };
  image?: string;
  brand?: string;
}

export function ProductSearch({ onProductSelect, currentMarketplace }: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [marketplace, setMarketplace] = useState(currentMarketplace);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showResults, setShowResults] = useState(false);

  const currencySymbol = getCurrencySymbol(marketplace);

  // Mock search function - in real implementation, this would call Amazon Product API
  const mockSearch = async (query: string, marketplace: string): Promise<SearchResult[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock search results based on query
    const mockResults: SearchResult[] = [
      {
        asin: "B08N5WRWNW",
        title: "Echo Dot (4th Gen) Smart speaker with Alexa",
        category: "15", // Electronics
        price: 29.99,
        dimensions: {
          length: 3.9,
          width: 3.9,
          height: 3.5,
          weight: 0.68
        },
        brand: "Amazon",
        image: "https://images-na.ssl-images-amazon.com/images/I/714Rq4k05UL._AC_SL1000_.jpg"
      },
      {
        asin: "B07YTK3JQD",
        title: "Wireless Bluetooth Headphones Over Ear",
        category: "15", // Electronics
        price: 39.99,
        dimensions: {
          length: 8.2,
          width: 7.1,
          height: 3.1,
          weight: 0.55
        },
        brand: "Generic",
      },
      {
        asin: "B085WSRS4M",
        title: "Stainless Steel Water Bottle 32oz",
        category: "15", // Home & Kitchen
        price: 24.95,
        dimensions: {
          length: 10.2,
          width: 3.1,
          height: 3.1,
          weight: 1.2
        },
        brand: "HydroFlask",
      }
    ].filter(product => 
      product.title.toLowerCase().includes(query.toLowerCase()) ||
      product.asin.toLowerCase().includes(query.toLowerCase()) ||
      product.brand?.toLowerCase().includes(query.toLowerCase())
    );

    return mockResults;
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setShowResults(false);

    try {
      const results = await mockSearch(searchQuery, marketplace);
      setSearchResults(results);
      setShowResults(true);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleProductSelect = (product: SearchResult) => {
    const productData: Partial<ProductInput> = {
      sellingPrice: product.price,
      category: product.category,
      marketplace: marketplace,
      length: product.dimensions.length,
      width: product.dimensions.width,
      height: product.dimensions.height,
      weight: product.dimensions.weight,
      // Estimate some common costs (user can adjust)
      cogs: product.price * 0.4, // Assume 40% COGS
      shippingCost: 2.50,
      adCost: product.price * 0.05, // 5% ad cost
      prepCost: 0.50,
      customsCost: 0,
      otherCost: 0,
    };

    onProductSelect(productData);
    setShowResults(false);
  };

  const getCategoryLabel = (categoryValue: string) => {
    const categories: Record<string, string> = {
      "15": "Electronics",
      "8": "Health & Personal Care",
      "5": "Apparel",
      "17": "Jewelry",
    };
    return categories[categoryValue] || "General";
  };

  return (
    <Card className="mb-6" data-testid="product-search-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Package className="w-5 h-5" />
          <span>Search Amazon Catalog</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Find existing Amazon products and auto-populate calculator details
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Search Form */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="w-full md:w-48">
              <Select 
                value={marketplace} 
                onValueChange={setMarketplace}
                data-testid="select-search-marketplace"
              >
                <SelectTrigger>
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
            
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search SKU, title, ISBN, UPC, EAN, or ASIN"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                data-testid="input-product-search"
              />
            </div>
            
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              className="px-8"
              data-testid="button-search-products"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </>
              )}
            </Button>
          </div>

          {/* Search Results */}
          {showResults && (
            <div className="mt-6 space-y-3">
              <h3 className="text-lg font-semibold">
                Search Results ({searchResults.length} found)
              </h3>
              
              {searchResults.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No products found for "{searchQuery}"</p>
                  <p className="text-sm">Try a different search term or ASIN</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {searchResults.map((product) => (
                    <div
                      key={product.asin}
                      className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleProductSelect(product)}
                      data-testid={`product-result-${product.asin}`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                          {product.image ? (
                            <img 
                              src={product.image} 
                              alt={product.title}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <Package className="w-8 h-8 text-muted-foreground" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm line-clamp-2 mb-1">
                            {product.title}
                          </h4>
                          
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              ASIN: {product.asin}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {getCategoryLabel(product.category)}
                            </Badge>
                            {product.brand && (
                              <Badge variant="outline" className="text-xs">
                                {product.brand}
                              </Badge>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-muted-foreground">
                            <div>Price: <span className="font-medium text-foreground">{currencySymbol}{product.price}</span></div>
                            <div>Size: <span className="font-medium text-foreground">{product.dimensions.length}"×{product.dimensions.width}"×{product.dimensions.height}"</span></div>
                            <div>Weight: <span className="font-medium text-foreground">{product.dimensions.weight} lbs</span></div>
                            <div className="text-accent">
                              <span className="font-medium">Click to use →</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}