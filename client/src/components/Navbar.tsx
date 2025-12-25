import { useState } from "react";
import { Link, useLocation } from "wouter";
import { FiMenu, FiX, FiShoppingBag, FiUser, FiSearch } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Simple scroll listener
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setIsScrolled(window.scrollY > 20);
    });
  }

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Customize", href: "/customize" },
    { name: "How it Works", href: "/how-it-works" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/10",
        isScrolled
          ? "bg-[#492c28]/95 backdrop-blur-md py-4 shadow-lg"
          : "bg-[#492c28] py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-heading font-bold text-white tracking-wider flex items-center gap-2">
            VAARA
            <span className="w-2 h-2 rounded-full bg-primary inline-block mb-1"></span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === link.href ? "text-primary" : "text-white/80"
                )}
              >
                {link.name}
              </a>
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-white/5">
            <FiSearch className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-white/5">
            <FiUser className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-white/5 relative">
            <FiShoppingBag className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white">
                <FiMenu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#492c28] border-none text-white w-[80%]">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <Link key={link.name} href={link.href}>
                    <a className="text-xl font-heading font-medium hover:text-primary transition-colors">
                      {link.name}
                    </a>
                  </Link>
                ))}
                <div className="h-px bg-white/10 w-full my-2"></div>
                <div className="flex gap-4">
                   <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 hover:text-white">
                    Login
                   </Button>
                   <Button className="w-full">Cart (0)</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
