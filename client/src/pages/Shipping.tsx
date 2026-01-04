import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiTruck, FiPackage, FiMapPin, FiClock, FiShield, FiCheck } from "react-icons/fi";

export default function Shipping() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <FiTruck className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Shipping Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Fast, reliable delivery across India
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiClock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                24-Hour Delivery
              </h3>
              <p className="text-sm text-muted-foreground">
                Express shipping across India
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiShield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                Secure Packaging
              </h3>
              <p className="text-sm text-muted-foreground">
                Premium protective materials
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiMapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                Track Your Order
              </h3>
              <p className="text-sm text-muted-foreground">
                Real-time tracking updates
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <FiTruck className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-heading font-bold text-[#492c28]">
                  Delivery Timeline
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  Most orders are delivered within 24-48 hours from order placement. We ship across all of India.
                </p>
                <ul className="space-y-3 ml-4">
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <span>Free shipping on all orders</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <span>24-hour express delivery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <span>Secure and premium packaging</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-primary to-[#ff8c42] rounded-3xl text-white text-center">
            <h3 className="text-2xl font-heading font-bold mb-2">
              Questions about shipping?
            </h3>
            <p className="mb-6 text-white/90">
              Our support team is here to help.
            </p>
            <button
              onClick={() => window.location.href = "/contact"}
              className="px-8 py-3 bg-white text-primary rounded-full font-bold hover:bg-white/90 transition-colors"
            >
              Contact Support
            </button>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}