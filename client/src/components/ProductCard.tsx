import { useState } from "react";
import { motion } from "framer-motion";
import { FiEye, FiShoppingBag, FiStar, FiX } from "react-icons/fi";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  delay?: number;
}

export default function ProductCard({ id, title, price, rating, image, category, delay = 0 }: ProductCardProps) {
  const [showQuickView, setShowQuickView] = useState(false);
  const { toast } = useToast();

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cartItem = {
      id,
      title,
      size: "15cm",
      quantity: 1,
      price,
      image
    };
    
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    existingCart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast({
      title: "Added to Cart!",
      description: `${title} (15cm)`,
      duration: 3000,
    });
  };

  const openQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQuickView(true);
  };

  return (
    <>
      <Link href={`/products/${id}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: delay * 0.1 }}
          className="group relative bg-white rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl hover:shadow-[#492c28]/5 transition-all duration-500 cursor-pointer"
        >
          <div className="relative aspect-[4/5] bg-[#f8f5f2] overflow-hidden">
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-wider rounded-full text-[#492c28]">
                {category}
              </span>
            </div>
            
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
              <Button 
                size="icon" 
                onClick={addToCart}
                className="rounded-full bg-white text-[#492c28] hover:bg-primary hover:text-white transition-colors h-12 w-12 shadow-lg translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75"
              >
                <FiShoppingBag className="w-5 h-5" />
              </Button>
              <Button 
                size="icon"
                onClick={openQuickView}
                className="rounded-full bg-white text-[#492c28] hover:bg-primary hover:text-white transition-colors h-12 w-12 shadow-lg translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100"
              >
                <FiEye className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-heading font-bold text-lg text-[#492c28] line-clamp-1">{title}</h3>
              <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-50 px-2 py-1 rounded-md">
                <FiStar className="fill-current" />
                {rating}
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="text-xl font-bold text-primary">
                ₹{price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                Base price • 15cm
              </span>
            </div>
          </div>
        </motion.div>
      </Link>

      {showQuickView && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowQuickView(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-heading font-bold text-[#492c28]">{title}</h2>
                <button onClick={() => setShowQuickView(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <img src={image} alt={title} className="w-full rounded-2xl" />
                
                <div>
                  <div className="text-3xl font-bold text-primary mb-4">
                    ₹{price.toLocaleString('en-IN')}
                  </div>
                  <p className="text-muted-foreground mb-6">
                    High-quality full-color 3D printed figurine with photorealistic details.
                  </p>
                  <Link href={`/products/${id}`}>
                    <Button className="w-full" size="lg">
                      View Full Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}