import { useState } from "react";
import { useLocation } from "wouter";
import { FiInstagram, FiTwitter, FiFacebook, FiMail } from "react-icons/fi";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thanks for subscribing to our newsletter.",
        duration: 3000,
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#492c28] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">VAARA</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Premium full-color UV 3D printing service bringing your imagination to life.
            </p>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => window.open("https://instagram.com", "_blank")}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open("https://twitter.com", "_blank")}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open("https://facebook.com", "_blank")}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setLocation("/")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/products")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/customize")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Customize
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/how-it-works")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  How It Works
                </button>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setLocation("/contact")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/faq")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/shipping")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLocation("/returns")}
                  className="text-white/70 hover:text-white transition-colors text-sm block text-left w-full"
                >
                  Returns & Refunds
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h4 className="font-bold mb-4">Stay Updated</h4>
            <p className="text-white/70 text-sm mb-4">
              Subscribe to our newsletter for updates and offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-primary"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-colors flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <FiMail className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2025 Vaara 3D. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button
                onClick={() => setLocation("/privacy-policy")}
                className="text-white/70 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setLocation("/terms-of-service")}
                className="text-white/70 hover:text-white transition-colors text-sm"
              >
                Terms of Service
              </button>
              <button
                onClick={() => setLocation("/cookie-policy")}
                className="text-white/70 hover:text-white transition-colors text-sm"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}