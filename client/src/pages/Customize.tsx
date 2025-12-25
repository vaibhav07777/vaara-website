import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FiUploadCloud, FiMaximize, FiCheck, FiShoppingCart } from "react-icons/fi";
import { motion } from "framer-motion";
import placeholderImg from "@assets/generated_images/abstract_3d_printing_art_for_hero_section.png";

export default function Customize() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 pt-20 container mx-auto px-4 md:px-6 py-8">
        <div className="grid lg:grid-cols-12 gap-8 h-full">
          
          {/* Left: Preview Area (Sticky) */}
          <div className="lg:col-span-8 lg:h-[calc(100vh-8rem)] lg:sticky lg:top-24">
             <div className="bg-[#f8f5f2] rounded-3xl h-full w-full flex items-center justify-center relative overflow-hidden border border-border">
                <div className="absolute top-6 left-6 z-10 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-[#492c28]">
                  Live Preview
                </div>
                
                {/* Placeholder 3D Viewer */}
                <img 
                  src={placeholderImg} 
                  alt="Preview" 
                  className="w-3/4 h-3/4 object-contain opacity-80 mix-blend-multiply"
                />

                <div className="absolute bottom-6 right-6 flex gap-2">
                   <Button variant="outline" size="icon" className="bg-white rounded-full"><FiMaximize /></Button>
                </div>
             </div>
          </div>

          {/* Right: Customization Controls */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl font-heading font-bold text-[#492c28]">Customizer</h1>
              <div className="flex items-center gap-2 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div 
                    key={s} 
                    className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-primary' : 'bg-gray-200'}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
               {step === 1 && (
                 <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
                    <h2 className="text-xl font-bold">Step 1: Upload Reference</h2>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                       <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                          <FiUploadCloud className="w-8 h-8" />
                       </div>
                       <p className="font-medium text-[#492c28]">Click to upload or drag & drop</p>
                       <p className="text-sm text-muted-foreground mt-2">Supports OBJ, STL, or Image references</p>
                    </div>
                 </motion.div>
               )}

               {step === 2 && (
                 <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
                    <h2 className="text-xl font-bold">Step 2: Choose Size</h2>
                    <div className="grid grid-cols-2 gap-4">
                       {['10cm', '15cm', '20cm', '30cm'].map((size) => (
                         <button key={size} className="border hover:border-primary rounded-xl p-4 text-center transition-all focus:ring-2 ring-primary">
                            <span className="block text-2xl font-bold text-[#492c28] mb-1">{size}</span>
                            <span className="text-xs text-muted-foreground">Standard</span>
                         </button>
                       ))}
                    </div>
                 </motion.div>
               )}

               {/* Placeholder for other steps */}
               {step > 2 && (
                 <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
                    <h2 className="text-xl font-bold">Step {step}: Configuration</h2>
                    <p className="text-muted-foreground">Detailed options for material, finish, and style would go here.</p>
                 </motion.div>
               )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-6 border-t border-border flex justify-between items-center bg-white p-6 rounded-2xl border border-border/50 shadow-sm sticky bottom-4">
               <div>
                  <p className="text-sm text-muted-foreground">Estimated Total</p>
                  <p className="text-2xl font-bold text-primary">$129.00</p>
               </div>
               <div className="flex gap-3">
                  {step > 1 && (
                    <Button variant="outline" onClick={() => setStep(s => s - 1)}>Back</Button>
                  )}
                  {step < 5 ? (
                    <Button onClick={() => setStep(s => s + 1)}>Next Step</Button>
                  ) : (
                    <Button className="bg-primary hover:bg-primary/90 gap-2">
                      <FiShoppingCart /> Add to Cart
                    </Button>
                  )}
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
