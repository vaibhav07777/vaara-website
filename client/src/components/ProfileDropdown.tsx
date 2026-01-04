import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiShoppingBag, FiHeart, FiSettings, FiLogOut, FiPackage } from "react-icons/fi";

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const user = {
    name: "Vaibhav",
    email: "vaibhav@vaara.com",
    isLoggedIn: true
  };

  const menuItems = [
    { icon: FiUser, label: "My Profile", href: "/profile" },
    { icon: FiPackage, label: "My Orders", href: "/orders" },
    { icon: FiShoppingBag, label: "Shopping Cart", href: "/cart" },
    { icon: FiHeart, label: "Wishlist", href: "/wishlist" },
    { icon: FiSettings, label: "Settings", href: "/settings" },
  ];

  const handleMenuClick = (href: string) => {
    setLocation(href);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-white/10 rounded-full transition-colors text-white relative"
      >
        <FiUser className="w-5 h-5" />
        {user.isLoggedIn && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border-2 border-[#492c28]" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50"
          >
            {user.isLoggedIn ? (
              <div className="p-4 bg-gradient-to-r from-primary to-[#ff8c42] text-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-sm text-white/80">{user.email}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 border-b">
                <p className="text-sm text-muted-foreground mb-3">
                  Sign in to access your account
                </p>
                <button 
                  onClick={() => handleMenuClick("/login")}
                  className="w-full py-2 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors"
                >
                  Sign In
                </button>
              </div>
            )}

            <div className="py-2">
              {menuItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleMenuClick(item.href)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer text-left"
                >
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium text-[#492c28]">{item.label}</span>
                </button>
              ))}
            </div>

            {user.isLoggedIn && (
              <div className="border-t">
                <button
                  onClick={() => {
                    console.log("Logout");
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-red-600"
                >
                  <FiLogOut className="w-5 h-5" />
                  <span className="font-medium">Log Out</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}