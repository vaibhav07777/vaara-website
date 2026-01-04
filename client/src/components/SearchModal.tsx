import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSearch } from "react-icons/fi";
import { useLocation } from "wouter";
import placeholderImg from "@assets/generated_images/3d_printed_character_figurine_placeholder.png";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const allProducts = [
    { id: "1", title: "Cyberpunk Ronin", price: 10320, category: "Character", image: placeholderImg },
    { id: "2", title: "Ethereal Dragon", price: 7160, category: "Creature", image: placeholderImg },
    { id: "3", title: "Mecha Suit", price: 12720, category: "Mecha", image: placeholderImg },
    { id: "4", title: "Forest Spirit", price: 5200, category: "Character", image: placeholderImg },
    { id: "5", title: "Space Marine", price: 8800, category: "Character", image: placeholderImg },
    { id: "6", title: "Wizard Bust", price: 6400, category: "Character", image: placeholderImg },
  ];

  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleProductClick = (productId: string) => {
    setLocation(`/products/${productId}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            className="relative w-full max-w-3xl mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-4 p-6 border-b">
              <FiSearch className="w-6 h-6 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-xl outline-none placeholder:text-muted-foreground"
                autoFocus
              />
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {searchQuery === "" ? (
                <div className="p-12 text-center">
                  <FiSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Start typing to search products...
                  </p>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-xl font-bold text-[#492c28] mb-2">
                    No results found
                  </p>
                  <p className="text-muted-foreground">
                    Try searching for something else
                  </p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product.id)}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-16 rounded-lg object-cover bg-[#f8f5f2]"
                      />
                      <div className="flex-1">
                        <h3 className="font-heading font-bold text-[#492c28]">
                          {product.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {product.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {searchQuery === "" && (
              <div className="p-6 bg-gray-50 border-t">
                <p className="text-sm font-bold text-[#492c28] mb-3">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Character", "Creature", "Mecha", "Dragon", "Ronin"].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-white rounded-full text-sm hover:bg-primary hover:text-white transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}