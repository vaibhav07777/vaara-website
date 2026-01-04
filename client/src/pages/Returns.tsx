import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiRotateCcw, FiDollarSign, FiClock, FiAlertCircle, FiCheck, FiPackage, FiX } from "react-icons/fi";

export default function Returns() {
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
              <FiRotateCcw className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Returns & Refunds Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Your satisfaction is our priority
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiClock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                7-Day Returns
              </h3>
              <p className="text-sm text-muted-foreground">
                Return within 7 days of delivery
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiDollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                Full Refund
              </h3>
              <p className="text-sm text-muted-foreground">
                100% money-back guarantee*
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border/50 text-center">
              <FiPackage className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-[#492c28] mb-2">
                Free Pickup
              </h3>
              <p className="text-sm text-muted-foreground">
                We arrange free return pickup
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {/* IMPORTANT NOTICE - Custom Products */}
            <div className="bg-red-50 rounded-3xl p-8 border-2 border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <FiAlertCircle className="w-8 h-8 text-red-600" />
                <h2 className="text-2xl font-heading font-bold text-red-900">
                  Important: Custom Products Policy
                </h2>
              </div>
              <div className="space-y-4 text-red-800">
                <p className="leading-relaxed font-bold text-lg">
                  ⚠️ NO RETURNS OR REFUNDS ON CUSTOMIZED PRODUCTS
                </p>
                <p className="leading-relaxed">
                  All custom 3D printed items are made to order based on your specific design, size, and requirements. Once production begins, these items cannot be returned or refunded as they are uniquely created for you.
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span>Custom uploads (your 3D files or images)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span>Personalized designs with custom specifications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <span>Made-to-order items with custom sizing</span>
                  </li>
                </ul>
                <p className="leading-relaxed font-medium mt-6">
                  Please review your design carefully before placing an order. We will send you a preview for approval before printing begins.
                </p>
              </div>
            </div>

            {/* Standard Products Return Policy */}
            <div className="bg-white rounded-3xl p-8 border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <FiRotateCcw className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-heading font-bold text-[#492c28]">
                  Return Policy (Standard Products Only)
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  We offer a 7-day return policy on our standard catalog products. If you're not satisfied with your purchase, you can return it within 7 days of delivery.
                </p>
                
                <h3 className="font-bold text-[#492c28] text-lg mt-6 mb-4">Eligible Returns (Standard Products)</h3>
                <ul className="space-y-3 ml-4">
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span>Defective or damaged products</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span>Wrong item delivered</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span>Manufacturing defects</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span>Printing errors (only on standard products)</span>
                  </li>
                </ul>

                <h3 className="font-bold text-[#492c28] text-lg mt-6 mb-4">Non-Returnable Items</h3>
                <ul className="space-y-3 ml-4">
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                    <span><strong>ALL customized/personalized products</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                    <span>Custom uploads after approval</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                    <span>Items damaged due to mishandling after delivery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiX className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                    <span>Products without original packaging</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Refund Policy */}
            <div className="bg-white rounded-3xl p-8 border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <FiDollarSign className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-heading font-bold text-[#492c28]">
                  Refund Policy
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  Refunds are processed only for eligible returns (standard products with defects or errors).
                </p>
                
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200 mt-6">
                  <h4 className="font-bold text-blue-900 mb-3">Refund Timeline</h4>
                  <ul className="space-y-2 text-blue-800 text-sm">
                    <li>• Refund initiated within 24-48 hours of receiving returned item</li>
                    <li>• Bank transfer: 5-7 business days</li>
                    <li>• UPI: 1-2 business days</li>
                    <li>• Original payment method will be used for refund</li>
                  </ul>
                </div>

                <p className="leading-relaxed font-bold text-red-600 mt-6">
                  ⚠️ NO REFUNDS on custom/personalized products under any circumstances
                </p>
              </div>
            </div>

            {/* Damaged Items Exception */}
            <div className="bg-green-50 rounded-3xl p-8 border border-green-200">
              <div className="flex items-center gap-3 mb-6">
                <FiPackage className="w-8 h-8 text-green-600" />
                <h2 className="text-2xl font-heading font-bold text-green-900">
                  Damaged Custom Products Exception
                </h2>
              </div>
              <div className="space-y-4 text-green-800">
                <p className="leading-relaxed">
                  While we do not accept returns on custom products, if your custom order arrives damaged during shipping or has manufacturing defects, we will:
                </p>
                <ul className="space-y-3 ml-4">
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Reprint your item for FREE</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span>Rush production to get you a replacement ASAP</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span>Free shipping on replacement</span>
                  </li>
                </ul>
                <p className="text-sm mt-4">
                  *You must report damage within 48 hours of delivery with photo proof
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-primary to-[#ff8c42] rounded-3xl text-white text-center">
            <h3 className="text-2xl font-heading font-bold mb-2">
              Questions about returns?
            </h3>
            <p className="mb-6 text-white/90">
              Our customer support team is ready to assist you.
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