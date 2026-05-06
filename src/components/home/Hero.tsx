"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import Scene from "./Scene";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* High-Res Luxury Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=3840"
          alt="Futuristic Luxury Interior"
          fill
          priority
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
      </div>
      
      {/* 3D Scene Overlay (Abstract elements) */}
      <div className="absolute inset-0 z-[1] opacity-60">
        <Scene />
      </div>
      
      {/* Overlay gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 pointer-events-none z-[2]" />

      <div className="container mx-auto px-4 md:px-8 z-10 relative h-full flex flex-col justify-between pt-32 pb-16">
        
        {/* Top Floating Metrics */}
        <div className="flex justify-between items-start w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden md:flex flex-col gap-1"
          >
            <span className="text-gold font-mono text-xs uppercase tracking-widest">Est. 2011</span>
            <span className="text-ivory/60 text-xs uppercase tracking-widest">Kondapur, HYD</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden md:flex flex-col items-end gap-1"
          >
            <span className="text-gold font-mono text-xs uppercase tracking-widest">Awwwards</span>
            <span className="text-ivory/60 text-xs uppercase tracking-widest">Site of the day</span>
          </motion.div>
        </div>

        {/* Main Center Content */}
        <div className="flex flex-col items-center justify-center flex-grow text-center mt-[-5%]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 font-medium">
              Designing Tomorrow’s Luxury Spaces
            </p>
            <h1 className="text-6xl md:text-[8rem] font-heading font-bold leading-none tracking-tighter mix-blend-difference text-ivory">
              ELITE <br />
              <span className="italic text-white/80">INTERIORS</span>
            </h1>
          </motion.div>
        </div>

        {/* Bottom CTA & Info */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 w-full">
          
          {/* Left info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="max-w-xs hidden md:block"
          >
            <p className="text-ivory/60 text-sm leading-relaxed font-light">
              Engineering architectural masterpieces in Kondapur through parametric design and avant-garde luxury.
            </p>
          </motion.div>

          {/* Glassmorphism CTA Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
          >
            <Link 
              href="/book-consultation" 
              className="interactive group relative overflow-hidden glass px-8 py-5 rounded-2xl border border-gold/30 bg-black/40 backdrop-blur-xl hover:bg-gold transition-all duration-500 flex items-center justify-between gap-6"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="font-medium text-sm tracking-widest uppercase text-ivory group-hover:text-black transition-colors relative z-10">
                Book Consultation
              </span>
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center group-hover:bg-black transition-colors relative z-10">
                <ArrowUpRight className="w-4 h-4 text-black group-hover:text-gold transition-colors" />
              </div>
            </Link>

            <Link 
              href="/portfolio" 
              className="interactive group glass px-8 py-5 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-xl hover:border-ivory/50 transition-all duration-500 flex items-center justify-between gap-6"
            >
              <span className="font-medium text-sm tracking-widest uppercase text-ivory/80 group-hover:text-ivory transition-colors">
                Watch Projects
              </span>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-ivory transition-colors">
                <Play className="w-3 h-3 text-ivory ml-1" />
              </div>
            </Link>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
