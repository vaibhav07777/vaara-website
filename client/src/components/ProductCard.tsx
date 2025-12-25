import { motion } from "framer-motion";
import { FiEye, FiShoppingBag, FiStar } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl hover:shadow-[#492c28]/5 transition-all duration-500"
    >
      {/* Image Area */}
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

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <Button size="icon" className="rounded-full bg-white text-[#492c28] hover:bg-primary hover:text-white transition-colors h-12 w-12 shadow-lg translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
            <FiShoppingBag className="w-5 h-5" />
          </Button>
          <Button size="icon" className="rounded-full bg-white text-[#492c28] hover:bg-primary hover:text-white transition-colors h-12 w-12 shadow-lg translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
            <FiEye className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-bold text-lg text-[#492c28] line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-50 px-2 py-1 rounded-md">
            <FiStar className="fill-current" />
            {rating}
          </div>
        </div>
        <div className="flex items-baseline justify-between mt-4">
          <span className="text-xl font-bold text-primary">${price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground font-medium underline decoration-dotted cursor-pointer hover:text-primary">
            + Quick Add
          </span>
        </div>
      </div>
    </motion.div>
  );
}
