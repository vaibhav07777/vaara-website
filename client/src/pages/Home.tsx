import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import { FiCpu, FiLayers, FiPackage, FiTruck } from "react-icons/fi";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* How It Works Section */}
        <section className="py-24 bg-secondary/30 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#492c28]">How It Works</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                From digital file to physical masterpiece in four simple steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: FiLayers, title: "Select Model", desc: "Choose from our catalog or upload your own 3D file." },
                { icon: FiCpu, title: "Customize", desc: "Pick size, material, and finish options." },
                { icon: FiPackage, title: "We Print", desc: "High-resolution SLA/FDM printing with expert cleanup." },
                { icon: FiTruck, title: "Fast Delivery", desc: "Securely packed and shipped worldwide." },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 rounded-3xl bg-white shadow-lg shadow-[#492c28]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2 text-[#492c28]">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FeaturedProducts />

        {/* Testimonials / Trust Section */}
        <section className="py-24 bg-[#492c28] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8">Trusted by Creators Worldwide</h2>
             <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex gap-1 text-primary mb-4">
                      {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
                    </div>
                    <p className="text-white/80 italic mb-6">"The print quality is absolutely insane. I couldn't believe the level of detail on the miniature. Will definitely order again!"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                      <div>
                        <p className="font-bold text-sm">Alex Johnson</p>
                        <p className="text-xs text-white/50">3D Artist</p>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
