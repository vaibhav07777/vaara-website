import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { FiArrowRight } from "react-icons/fi";
import placeholderImg from "@assets/generated_images/3d_printed_character_figurine_placeholder.png";

export default function FeaturedProducts() {
  const products = [
    {
      id: "1",
      title: "Cyberpunk Ronin",
      price: 129.00,
      rating: 4.8,
      category: "Character",
      image: placeholderImg,
    },
    {
      id: "2",
      title: "Ethereal Dragon",
      price: 89.50,
      rating: 4.9,
      category: "Creature",
      image: placeholderImg,
    },
    {
      id: "3",
      title: "Mecha Suit MK-IV",
      price: 159.00,
      rating: 5.0,
      category: "Mecha",
      image: placeholderImg,
    },
    {
      id: "4",
      title: "Forest Spirit",
      price: 65.00,
      rating: 4.7,
      category: "Fantasy",
      image: placeholderImg,
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#492c28]">Featured Creations</h2>
            <p className="text-muted-foreground max-w-md">Explore our most popular community-created designs, ready to be printed and shipped to your door.</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 group">
            View All Products 
            <FiArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <ProductCard key={product.id} {...product} delay={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
