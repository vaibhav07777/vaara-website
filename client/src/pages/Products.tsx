import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FiFilter, FiChevronDown } from "react-icons/fi";
import placeholderImg from "@assets/generated_images/3d_printed_character_figurine_placeholder.png";

export default function Products() {
  const products = Array.from({ length: 8 }).map((_, i) => ({
    id: i.toString(),
    title: ["Cyberpunk Ronin", "Ethereal Dragon", "Mecha Suit", "Forest Spirit", "Space Marine", "Wizard Bust"][i % 6],
    price: 50 + i * 20,
    rating: 4.5 + (i % 5) * 0.1,
    category: ["Character", "Creature", "Mecha"][i % 3],
    image: placeholderImg
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12 container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-heading font-bold text-[#492c28]">Catalog</h1>
            <p className="text-muted-foreground mt-2">Explore our collection of print-ready designs.</p>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="popular">
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8 bg-white p-6 rounded-2xl h-fit border border-border/50 sticky top-24">
            <div className="flex items-center justify-between lg:hidden">
               <h3 className="font-bold text-lg">Filters</h3>
               <Button variant="ghost" size="icon"><FiChevronDown /></Button>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-[#492c28]">Categories</h3>
              <div className="space-y-2">
                {["Characters", "Creatures", "Mecha", "Props", "Busts"].map((cat) => (
                  <div key={cat} className="flex items-center space-x-2">
                    <Checkbox id={cat} />
                    <label htmlFor={cat} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {cat}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading font-bold text-[#492c28]">Price Range</h3>
              <Slider defaultValue={[50]} max={500} step={1} className="py-4" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$0</span>
                <span>$500+</span>
              </div>
            </div>

             <Button className="w-full" variant="outline">Reset Filters</Button>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, idx) => (
                <ProductCard key={product.id} {...product} delay={idx % 3} />
              ))}
            </div>
            
            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" disabled>Previous</Button>
              <Button variant="outline" className="bg-primary text-white border-primary">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
