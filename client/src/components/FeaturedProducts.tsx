import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, Star, Eye, Plus, Minus } from "lucide-react";
import { useLocation } from "wouter";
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

export default function FeaturedProducts() {
  const [, setLocation] = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { addToCart, getCartQuantity, increaseQuantity, decreaseQuantity } = useCart();

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      setLoading(true);
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PRODUCTS
      );
      
      const allProducts = response.documents as Product[];
      const featuredProducts = allProducts.filter(p => p.featured);
      
      setProducts(
        featuredProducts.length > 0 
          ? featuredProducts.slice(0, 4) 
          : allProducts.slice(0, 4)
      );
    } catch (error) {
      console.error("Error loading featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.title} added to your cart`,
    });
  };

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-[#492c28] mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-muted-foreground">
              Loading our finest 3D printed creations...
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-4xl font-heading font-bold text-[#492c28] mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              No products available yet. Check back soon!
            </p>
            <Button 
              onClick={() => setLocation("/products")}
              className="bg-[#FF6B35] hover:bg-[#ff8c42]"
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-[#492c28] mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-muted-foreground">
            Discover our finest 3D printed creations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <Card 
              key={product.$id}
              className="group cursor-pointer overflow-hidden border-border/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              onClick={() => setLocation(`/products/${product.$id}`)}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1616796330056-55d8df292c6c?w=400&h=400&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation(`/products/${product.$id}`);
                    }}
                  >
                    <Eye className="w-5 h-5 text-primary" />
                  </button>
                  <button
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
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
                </div>

                <div className="absolute top-4 left-4 px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full shadow-lg">
                  {product.category.toUpperCase()}
                </div>
              </div>

              <CardContent className="p-5">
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
                      className="bg-[#FF6B35] hover:bg-[#ff8c42] shadow-md"
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Add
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
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => setLocation("/products")}
            className="bg-gradient-to-r from-[#FF6B35] to-[#ff8c42] text-white font-bold px-8 py-6 text-lg hover:shadow-xl transition-all"
          >
            View All Products →
          </Button>
        </div>
      </div>
    </section>
  );
}