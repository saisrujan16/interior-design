"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Elite Interiors completely transformed our penthouse. The futuristic aesthetic combined with ultimate comfort is exactly what we envisioned. Absolute architectural perfection.",
    author: "Vikram R.",
    role: "CEO, TechNova",
  },
  {
    quote: "From the initial VR walkthrough to the final handover, the process was seamless. They don't just design spaces; they engineer living experiences.",
    author: "Ananya S.",
    role: "Homeowner, Jubilee Hills",
  },
  {
    quote: "The attention to detail and the quality of the bespoke furniture is unmatched in Hyderabad. A truly premium turnkey experience.",
    author: "Rahul M.",
    role: "Director, M-Corp",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-obsidian relative overflow-hidden">
      
      {/* Dynamic Background Noise/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent opacity-50" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold tracking-[0.2em] uppercase text-sm mb-4 block">Client Perspectives</span>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <Quote className="absolute -top-10 md:-top-20 -left-4 md:-left-12 w-32 h-32 md:w-48 md:h-48 text-gold/5 rotate-180 z-0 pointer-events-none" />
          <Quote className="absolute -bottom-10 md:-bottom-20 -right-4 md:-right-12 w-32 h-32 md:w-48 md:h-48 text-gold/5 z-0 pointer-events-none" />
          
          <div className="glass p-8 md:p-16 rounded-[2rem] relative z-10 border-white/5 bg-black/40 backdrop-blur-2xl shadow-2xl min-h-[400px] flex flex-col justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="flex flex-col items-center text-center gap-10"
              >
                <p className="text-2xl md:text-5xl font-heading leading-tight italic text-ivory drop-shadow-lg">
                  &ldquo;{testimonials[currentIndex].quote}&rdquo;
                </p>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-1 bg-gold rounded-full mb-4" />
                  <p className="font-bold text-xl text-gold tracking-wide">{testimonials[currentIndex].author}</p>
                  <p className="text-ivory/40 text-sm tracking-[0.2em] uppercase">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`transition-all duration-500 ${
                    currentIndex === index 
                      ? "bg-gold w-8 h-2 rounded-full" 
                      : "bg-ivory/20 w-2 h-2 rounded-full hover:bg-ivory/40"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

