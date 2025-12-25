import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import heroImage from "@assets/generated_images/abstract_3d_printing_art_for_hero_section.png";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f8f5f2] -z-10 rounded-l-[100px] hidden lg:block" />
      <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary text-primary text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Next Gen Manufacturing
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-[1.1] text-[#492c28]">
            Bring Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">
              Imagination
            </span> <br/>
            To Life.
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Premium 3D printing service for creators and collectors. High-fidelity materials, stunning finishes, and infinite customization possibilities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all rounded-full">
              Start Customizing
              <FiArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base border-2 hover:bg-secondary/50 rounded-full">
              View Products
            </Button>
          </div>

          <div className="pt-8 flex items-center gap-8 border-t border-border/50">
            <div>
              <p className="text-3xl font-heading font-bold text-[#492c28]">5k+</p>
              <p className="text-sm text-muted-foreground">Models Created</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-[#492c28]">4.9</p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-[#492c28]">24h</p>
              <p className="text-sm text-muted-foreground">Fast Turnaround</p>
            </div>
          </div>
        </motion.div>

        {/* Visual / 3D Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] lg:h-[700px] w-full flex items-center justify-center"
        >
          <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#492c28]/10 border-4 border-white">
            <img 
              src={heroImage} 
              alt="3D Printed Art" 
              className="w-full h-full object-cover"
            />
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 max-w-[200px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiPlay className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#492c28]">Watch Process</p>
                  <p className="text-[10px] text-muted-foreground">See how it's made</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
