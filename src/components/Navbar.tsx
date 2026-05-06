"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "3D Experience", path: "/3d-experience" },
  { name: "Process", path: "/process" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div
            className={`flex items-center justify-between rounded-full transition-all duration-300 ${
              isScrolled ? "glass px-6 py-3" : "bg-transparent px-2"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-heading text-2xl font-bold tracking-tighter text-ivory group-hover:text-gold transition-colors">
                ELITE<span className="text-gold">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`interactive text-sm tracking-wide transition-colors hover:text-gold relative group ${
                    pathname === link.path ? "text-gold" : "text-ivory/80"
                  }`}
                >
                  {link.name}
                  {pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-gold"
                    />
                  )}
                </Link>
              ))}
            </nav>

            <div className="hidden md:block">
              <Link href="/contact" className="interactive inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-full bg-gold text-obsidian hover:bg-ivory transition-all group">
                Consultation
                <ArrowUpRight className="w-4 h-4 ml-1 group-hover:rotate-45 transition-transform" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-ivory p-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-obsidian flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-heading text-2xl font-bold text-ivory">
                ELITE<span className="text-gold">.</span>
              </span>
              <button
                className="text-ivory p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 flex-grow justify-center px-4">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  key={link.name}
                >
                  <Link
                    href={link.path}
                    className="text-4xl font-heading text-ivory hover:text-gold transition-colors block"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-auto pb-8"
            >
              <Link href="/contact" className="w-full inline-flex items-center justify-center font-medium rounded-full bg-gold text-obsidian py-6 text-lg" onClick={() => setIsMobileMenuOpen(false)}>
                Book a Consultation
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
