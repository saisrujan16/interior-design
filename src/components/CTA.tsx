"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-black border-t border-white/5">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/80 to-black pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="glass p-12 md:p-24 rounded-[3rem] border-gold/10 bg-black/40 backdrop-blur-2xl text-center max-w-5xl mx-auto shadow-[0_0_50px_rgba(212,175,55,0.05)] relative overflow-hidden">
          
          {/* Subtle animated border line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-50" />
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-50" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm mb-8 block font-medium">
              Begin Your Architectural Journey
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-10 max-w-4xl mx-auto leading-tight text-ivory drop-shadow-lg">
              READY TO REDEFINE YOUR <br />
              <span className="italic text-white/50">REALITY?</span>
            </h2>
            <p className="text-lg md:text-xl text-ivory/60 max-w-2xl mx-auto mb-16 font-light leading-relaxed">
              Schedule an exclusive one-on-one consultation with our lead architects to discuss your vision and experience the future of luxury living.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link 
                href="/book-consultation" 
                className="interactive inline-flex items-center justify-center font-medium rounded-full bg-gold text-black hover:bg-white h-16 px-12 text-lg group transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] w-full sm:w-auto"
              >
                Book Private Consultation
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="interactive inline-flex items-center justify-center font-medium rounded-full border border-gold/30 text-gold hover:bg-gold/10 h-16 px-12 text-lg transition-all duration-500 w-full sm:w-auto"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
