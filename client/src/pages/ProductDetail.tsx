import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, ShoppingCart, Heart, ChevronLeft, Loader2 } from "lucide-react";
import { databases, DATABASE_ID, COLLECTIONS } from "@/lib/appwrite";
import { useToast } from "@/hooks/use-toast";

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

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const [, setLocation] = useLocation();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("15cm");
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  const sizes = [
    { size: "15cm", price: 0 },
    { size: "18cm", price: 2000 },
    { size: "24cm", price: 5000 },
    { size: "30cm", price: 8000 },
  ];

  useEffect(() => {
    if (params?.id) {
      loadProduct(params.id);
    }
  }, [params?.id]);

  const loadProduct = async (productId: string) => {
    try {
      setLoading(true);
      const response = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.PRODUCTS,
        productId
      );
      setProduct(response as Product);
    } catch (error) {
      console.error("Error loading product:", error);
      toast({
        title: "Error",
        description: "Failed to load product details",
        variant: "destructive",
      });
      setLocation("/products");
    } finally {
      setLoading(false);
    }
  };

  const calculatePrice = () => {
    if (!product) return 0;
    const sizePrice = sizes.find((s) => s.size === selectedSize)?.price || 0;
    return (product.basePrice + sizePrice) * quantity;
  };

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${product?.title} (${selectedSize}) × ${quantity} added to your cart`,
    });
  };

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

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
            <Button onClick={() => setLocation("/products")}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Button>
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
        {/* Back Button */}
        <button
          onClick={() => setLocation("/products")}
          className="flex items-center gap-2 text-muted-foreground hover:text-[#492c28] mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-medium">Back to Products</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden border-border/50">
              <div className="bg-gray-100 p-8">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-[500px] object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1616796330056-55d8df292c6c?w=800";
                  }}
                />
              </div>
            </Card>

            <div className="flex gap-2">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {product.category}
              </span>
              {product.featured && (
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                  Featured
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-4">
                {product.title}
              </h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < (product.rating || 0)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                {product.reviews && (
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews} reviews)
                  </span>
                )}
              </div>

              <div className="text-4xl font-bold text-primary mb-6">
                ₹{calculatePrice().toLocaleString()}
              </div>
            </div>

            {product.description && (
              <div>
                <h3 className="font-bold text-lg text-[#492c28] mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Select Size */}
            <div>
              <h3 className="font-bold text-lg text-[#492c28] mb-3">Select Size</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {sizes.map((s) => (
                  <button
                    key={s.size}
                    onClick={() => setSelectedSize(s.size)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedSize === s.size
                        ? "border-primary bg-primary text-white"
                        : "border-gray-200 hover:border-primary"
                    }`}
                  >
                    <div className="font-bold">{s.size}</div>
                    {s.price > 0 && (
                      <div className="text-sm mt-1">+₹{s.price.toLocaleString()}</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-bold text-lg text-[#492c28] mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary transition-colors flex items-center justify-center text-xl font-bold"
                >
                  −
                </button>
                <span className="text-2xl font-bold min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary transition-colors flex items-center justify-center text-xl font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                size="lg"
                className="flex-1 bg-[#FF6B35] hover:bg-[#ff8c42] h-14 text-lg"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-6 border-2 border-primary hover:bg-primary hover:text-white"
                onClick={() => {
                  toast({
                    title: "Added to Wishlist",
                    description: `${product.title} added to your wishlist`,
                  });
                }}
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}