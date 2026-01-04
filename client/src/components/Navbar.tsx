import { Link, useLocation } from "wouter";
import { useState } from "react";
import { ShoppingCart, Search, Menu, X, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { items } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  // Fix: Handle undefined items
  const totalItems = items ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/customize", label: "Customize" },
    { href: "/how-it-works", label: "How it Works" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#492c28] text-white shadow-lg">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo - FIXED: Removed nested <a> tag */}
          <Link href="/">
            <div className="flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-12 h-12 bg-[#FF6B35] rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold">V</span>
              </div>
              <span className="text-2xl font-heading font-bold hidden sm:block">
                VAARA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-base font-medium hover:text-[#FF6B35] transition-colors cursor-pointer ${
                    location === link.href ? "text-[#FF6B35]" : ""
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Profile Icon - Only Icon, No Username */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-colors">
                    <User className="w-5 h-5" />
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold text-[#492c28]">
                      {user?.name || 'User'}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {user?.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setLocation('/profile')}>
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLocation('/orders')}>
                    My Orders
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={handleLogout}
                    className="text-red-600 focus:text-red-600"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                onClick={() => setLocation('/register')}
                className="flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <User className="w-5 h-5" />
              </button>
            )}

            {/* Cart Icon with Badge - FIXED: Removed nested <a> tag */}
            <Link href="/cart">
              <div className="relative p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div
                  className={`block py-3 px-4 hover:bg-white/10 rounded-lg transition-colors cursor-pointer ${
                    location === link.href ? "text-[#FF6B35] bg-white/5" : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            
            {isAuthenticated && (
              <>
                <div className="border-t border-white/10 my-2"></div>
                <div className="px-4 py-2">
                  <p className="text-sm font-semibold">{user?.name}</p>
                  <p className="text-xs text-gray-300 truncate">{user?.email}</p>
                </div>
                <Link href="/profile">
                  <div className="block py-3 px-4 hover:bg-white/10 rounded-lg transition-colors cursor-pointer" onClick={() => setIsOpen(false)}>
                    My Profile
                  </div>
                </Link>
                <Link href="/orders">
                  <div className="block py-3 px-4 hover:bg-white/10 rounded-lg transition-colors cursor-pointer" onClick={() => setIsOpen(false)}>
                    My Orders
                  </div>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="w-full text-left py-3 px-4 hover:bg-white/10 rounded-lg transition-colors text-red-400"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}