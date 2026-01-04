import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          q: "How long does shipping take?",
          a: "We offer 24-hour express delivery within India. Orders are typically processed within 2-4 hours and delivered the next business day."
        },
        {
          q: "Do you ship internationally?",
          a: "Currently, we only ship within India. International shipping is coming soon!"
        },
        {
          q: "How can I track my order?",
          a: "Once your order ships, you'll receive a tracking number via email. You can also track your order from the 'My Orders' section in your profile."
        },
        {
          q: "What if my order arrives damaged?",
          a: "We take great care in packaging, but if your item arrives damaged, please contact us within 48 hours with photos and we'll send a replacement immediately."
        }
      ]
    },
    {
      category: "3D Printing & Quality",
      questions: [
        {
          q: "What technology do you use for printing?",
          a: "We use the Mimaki 3DUJ-2207 UV inkjet printer, which offers full CMYK color printing with 10 million+ colors and 0.019mm layer resolution for photorealistic quality."
        },
        {
          q: "What materials do you use?",
          a: "We use museum-grade UV-cured resin that provides exceptional detail, durability, and color accuracy. All prints have a glossy finish and are ready to display."
        },
        {
          q: "Can I customize the size?",
          a: "Yes! We offer sizes from 15cm to 30cm. Each size has different pricing. You can select your preferred size on the product page."
        },
        {
          q: "How durable are the prints?",
          a: "Our UV-cured prints are extremely durable and resistant to fading, yellowing, and environmental damage. They're designed to last for years with proper care."
        }
      ]
    },
    {
      category: "Customization",
      questions: [
        {
          q: "Can I upload my own 3D model?",
          a: "Yes! You can upload STL, OBJ, and other popular 3D file formats. Our team will review your file and provide a quote within 24 hours."
        },
        {
          q: "What file formats do you accept?",
          a: "We accept STL, OBJ, FBX, and most common 3D file formats. If you're unsure, contact us and we'll help!"
        },
        {
          q: "Can you help me design a custom model?",
          a: "While we don't offer full 3D modeling services, we can make minor adjustments to existing models. For complex custom designs, we can recommend partner designers."
        },
        {
          q: "How much do custom prints cost?",
          a: "Custom print pricing depends on size, complexity, and color requirements. Upload your file and we'll provide a detailed quote."
        }
      ]
    },
    {
      category: "Payment & Pricing",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept credit/debit cards (Visa, Mastercard, Amex), UPI, net banking, and popular digital wallets."
        },
        {
          q: "Is pricing in Indian Rupees?",
          a: "Yes, all prices are displayed in Indian Rupees (₹). The price varies based on the size you select."
        },
        {
          q: "Do you offer bulk discounts?",
          a: "Yes! Contact us for orders of 10+ units and we'll provide special pricing."
        },
        {
          q: "Are there any hidden fees?",
          a: "No hidden fees! The price you see includes everything. Shipping is free on all orders."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground">
              Got questions? We've got answers!
            </p>
          </div>

          <div className="space-y-8">
            {faqs.map((category, catIndex) => (
              <div key={catIndex}>
                <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((faq, qIndex) => {
                    const globalIndex = catIndex * 10 + qIndex;
                    const isOpen = openIndex === globalIndex;

                    return (
                      <div
                        key={qIndex}
                        className="bg-white rounded-2xl border border-border/50 overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                          className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-heading font-bold text-lg text-[#492c28] pr-4">
                            {faq.q}
                          </span>
                          {isOpen ? (
                            <FiChevronUp className="w-6 h-6 text-primary flex-shrink-0" />
                          ) : (
                            <FiChevronDown className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-6 pb-6"
                          >
                            <p className="text-muted-foreground leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-primary to-[#ff8c42] rounded-3xl text-white text-center">
            <h3 className="text-2xl font-heading font-bold mb-2">
              Still have questions?
            </h3>
            <p className="mb-6 text-white/90">
              We're here to help! Reach out to our support team.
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