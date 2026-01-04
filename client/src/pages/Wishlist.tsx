import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import placeholderImg from "@assets/generated_images/3d_printed_character_figurine_placeholder.png";

export default function Wishlist() {
  const { toast } = useToast();
  const [wishlistItems, setWishlistItems] = useState([
    { id: "1", title: "Cyberpunk Ronin", price: 10320, category: "Character", image: placeholderImg, rating: 4.8 },
    { id: "2", title: "Ethereal Dragon", price: 7160, category: "Creature", image: placeholderImg, rating: 4.9 },
    { id: "3", title: "Mecha Suit", price: 12720, category: "Mecha", image: placeholderImg, rating: 5.0 },
    { id: "4", title: "Forest Spirit", price: 5200, category: "Character", image: placeholderImg, rating: 4.7 },
  ]);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
    toast({
      title: "Removed from Wishlist",
      description: "Item has been removed from your wishlist",
      duration: 2000,
    });
  };

  const addToCart = (item: any) => {
    const cartItem = {
      id: item.id,
      title: item.title,
      size: "15cm",
      quantity: 1,
      price: item.price,
      image: item.image
    };
    
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    existingCart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast({
      title: "Added to Cart!",
      description: `${item.title} has been added to your cart`,
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-2">
                My Wishlist
              </h1>
              <p className="text-muted-foreground">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            <FiHeart className="w-12 h-12 text-primary fill-current" />
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-20">
              <FiHeart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-heading font-bold text-[#492c28] mb-2">
                Your Wishlist is Empty
              </h3>
              <p className="text-muted-foreground mb-6">
                Start adding products you love!
              </p>
              <Button onClick={() => window.location.href = "/products"}>
                Browse Products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl transition-all group"
                >
                  <div className="relative aspect-square bg-[#f8f5f2]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-red-50 transition-colors shadow-lg"
                    >
                      <FiTrash2 className="w-5 h-5 text-red-500" />
                    </button>
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-[#492c28]">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg text-[#492c28] mb-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex text-yellow-500">
                        {"★".repeat(Math.floor(item.rating))}
                        {"☆".repeat(5 - Math.floor(item.rating))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {item.rating}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-primary">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <Button
                        size="sm"
                        onClick={() => addToCart(item)}
                        className="rounded-full"
                      >
                        <FiShoppingCart className="mr-2 w-4 h-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}