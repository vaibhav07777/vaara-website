import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiUpload, FiSettings, FiPrinter, FiPackage, FiCheck } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: FiUpload,
      title: "Upload Your Design",
      description: "Choose from our library or upload your own 3D model. We support STL, OBJ, and other popular formats.",
      color: "from-orange-500 to-amber-500"
    },
    {
      number: "02",
      icon: FiSettings,
      title: "Customize & Configure",
      description: "Select your preferred size, finish, and color options. Our full-color UV printing offers 10 million+ colors.",
      color: "from-amber-500 to-yellow-500"
    },
    {
      number: "03",
      icon: FiPrinter,
      title: "We Print with Precision",
      description: "Your model is printed using our Mimaki 3DUJ UV printer with photorealistic quality and 0.019mm layer resolution.",
      color: "from-orange-600 to-red-500"
    },
    {
      number: "04",
      icon: FiPackage,
      title: "Quality Check & Ship",
      description: "Every print undergoes rigorous quality inspection before being carefully packaged and shipped to your door.",
      color: "from-red-500 to-pink-500"
    }
  ];

  const features = [
    {
      icon: FiCheck,
      title: "10 Million+ Colors",
      description: "Full CMYK color spectrum with photorealistic quality"
    },
    {
      icon: FiCheck,
      title: "UV Instant Cure",
      description: "No waiting - parts are ready immediately after printing"
    },
    {
      icon: FiCheck,
      title: "24h Turnaround",
      description: "Fast production without compromising on quality"
    },
    {
      icon: FiCheck,
      title: "Museum Quality",
      description: "Professional finish suitable for display and collection"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#492c28] to-[#2d1a16] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              How It Works
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
              From digital design to physical masterpiece in just 4 simple steps. 
              Experience the future of full-color 3D printing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:gap-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-12`}
              >
                <div className="flex-1 flex justify-center">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-10 rounded-full blur-2xl scale-150`} />
                    
                    <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-white shadow-2xl flex items-center justify-center border-4 border-white">
                      <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                        <step.icon className="w-16 h-16 md:w-20 md:h-20 text-white" />
                      </div>
                      
                      <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[#492c28] text-white flex items-center justify-center font-heading font-bold text-2xl shadow-lg">
                        {step.number}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#492c28] mb-4">
                    {step.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8f5f2]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#492c28] mb-4">
              Why Choose Vaara?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              State-of-the-art Mimaki UV technology delivering unmatched quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#492c28] mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-[#ff8c42] rounded-3xl p-12 md:p-16 text-center text-white"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of creators bringing their imagination to life with Vaara's 
              full-color 3D printing technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/customize">
                <Button 
                  size="lg" 
                  className="h-14 px-8 bg-white text-primary hover:bg-white/90 rounded-full text-base font-bold"
                >
                  Start Your Project
                </Button>
              </Link>
              <Link href="/products">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-8 border-2 border-white text-white hover:bg-white/10 rounded-full text-base font-bold"
                >
                  Browse Products
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}