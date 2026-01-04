import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Heart, ShoppingCart, Star, Loader2, RefreshCw, Plus, Minus } from "lucide-react";
import { databases, DATABASE_ID, COLLECTIONS } from "@/lib/appwrite";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";

interface Product {
  $id: string;
  title: string;
  description?: string;
  basePrice: number;
  category: string;
  imageUrl: string;
  rating?: number;
  reviews?: number;
  inStock: boolean;
  featured: boolean;
}

export default function Products() {
  const [, setLocation] = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const { toast } = useToast();
  const { addToCart, getCartQuantity, increaseQuantity, decreaseQuantity } = useCart();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      console.log("Loading products from Appwrite...");
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PRODUCTS
      );
      console.log("Products loaded:", response.documents);
      setProducts(response.documents as Product[]);
      
      if (response.documents.length === 0) {
        toast({
          title: "No Products",
          description: "No products found in database. Add some in the admin panel!",
        });
      }
    } catch (error) {
      console.error("Error loading products:", error);
      toast({
        title: "Error",
        description: "Failed to load products. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.inStock) {
      addToCart(product);
      toast({
        title: "Added to Cart",
        description: `${product.title} added to your cart`,
      });
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  console.log("Total products:", products.length);
  console.log("Filtered products:", filteredProducts.length);
  console.log("Current filters:", { searchQuery, categoryFilter });

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-center h-96">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
            Our Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of high-quality 3D printed products
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 bg-white p-6 rounded-2xl shadow-sm border border-border/50">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search products..."
              className="pl-12 h-12 border-gray-200 bg-gray-50/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[200px] h-12 border-gray-200">
              <Filter className="w-4 h-4 mr-2 text-gray-400" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="lg"
            onClick={loadProducts}
            className="h-12"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No products found</p>
            {products.length === 0 ? (
              <p className="text-gray-400 text-sm mt-2">
                Add products in the admin panel at localhost:5000
              </p>
            ) : (
              <p className="text-gray-400 text-sm mt-2">
                Try adjusting your filters or search
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card
                key={product.$id}
                className="group cursor-pointer overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => setLocation(`/products/${product.$id}`)}
              >
                <div className="relative overflow-hidden bg-gray-100">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1616796330056-55d8df292c6c?w=400&h=400&fit=crop";
                    }}
                  />
                  <button
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      toast({
                        title: "Added to Wishlist",
                        description: `${product.title} added to your wishlist`,
                      });
                    }}
                  >
                    <Heart className="w-5 h-5 text-primary" />
                  </button>
                  {product.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                      Featured
                    </div>
                  )}
                  {!product.inStock && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                      Out of Stock
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg text-[#492c28] mb-2 line-clamp-1">
                    {product.title}
                  </h3>
                  {product.description && (
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < (product.rating || 0)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    {product.reviews && (
                      <span className="text-xs text-muted-foreground ml-1">
                        ({product.reviews})
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-primary">
                      ₹{product.basePrice.toLocaleString()}
                    </div>
                    
                    {getCartQuantity(product.$id) === 0 ? (
                      <Button
                        size="sm"
                        className="bg-[#FF6B35] hover:bg-[#ff8c42]"
                        disabled={!product.inStock}
                        onClick={(e) => handleAddToCart(product, e)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        {product.inStock ? "Add" : "Unavailable"}
                      </Button>
                    ) : (
                      <div 
                        className="flex items-center gap-2 bg-[#FF6B35] rounded-md shadow-md"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 text-white hover:bg-[#e55a2b] hover:text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            decreaseQuantity(product.$id);
                          }}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        
                        <span className="text-white font-bold min-w-[2rem] text-center">
                          {getCartQuantity(product.$id)}
                        </span>
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 text-white hover:bg-[#ff8c42] hover:text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            increaseQuantity(product.$id);
                          }}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}