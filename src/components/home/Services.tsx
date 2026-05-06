"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Box, Compass, Layers, PenTool } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Turnkey Architecture",
    description: "End-to-end futuristic execution from conceptual spatial design to the final handover, ensuring zero compromise on quality.",
    icon: <Box className="w-8 h-8 text-gold" />,
    link: "/services/turnkey",
  },
  {
    title: "Spatial Planning",
    description: "Avant-garde layouts prioritizing flow, acoustic balance, and symmetry for elite residential and commercial properties.",
    icon: <Compass className="w-8 h-8 text-gold" />,
    link: "/services/architectural",
  },
  {
    title: "Bespoke Furnishing",
    description: "Custom-crafted, premium furniture pieces designed exclusively for your space using the rarest materials globally.",
    icon: <PenTool className="w-8 h-8 text-gold" />,
    link: "/services/bespoke",
  },
  {
    title: "Immersive 3D/VR",
    description: "Hyper-realistic VR and 3D walkthroughs allowing you to experience the luxury before construction begins.",
    icon: <Layers className="w-8 h-8 text-gold" />,
    link: "/services/3d-viz",
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section className="py-32 relative bg-obsidian overflow-hidden" ref={containerRef}>
      
      {/* Background Element */}
      <motion.div 
        style={{ y, rotate: y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold/5 rounded-full pointer-events-none"
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]), rotate: useTransform(scrollYProgress, [0, 1], [0, -180]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold/10 rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-4 block">The Services</span>
            <h2 className="text-5xl md:text-7xl font-heading font-bold">
              ENGINEERED <span className="text-white/50 italic">EXPERIENCES</span>
            </h2>
          </div>
          <Link href="/services" className="interactive flex items-center gap-2 text-gold hover:text-ivory transition-colors group pb-2 uppercase tracking-widest text-sm">
            View All Capabilities
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              <Link href={service.link} className="interactive block h-full">
                <div className="glass p-12 h-full rounded-[2rem] relative overflow-hidden transition-all duration-700 bg-black/40 border-white/5 group-hover:bg-gold group-hover:border-gold">
                  
                  <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                    <div className="flex justify-between items-start">
                      <div className="p-5 bg-black rounded-2xl border border-white/10 group-hover:border-black/20 transition-colors duration-500">
                        {service.icon}
                      </div>
                      <span className="text-gold/50 font-mono text-xl group-hover:text-black/50 transition-colors">0{index + 1}</span>
                    </div>
                    
                    <div>
                      <h3 className="text-3xl font-heading font-bold mb-4 text-ivory group-hover:text-black transition-colors duration-500">
                        {service.title}
                      </h3>
                      <p className="text-ivory/60 leading-relaxed group-hover:text-black/80 transition-colors duration-500">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Expand CTA Circle */}
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-black flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bottom-4 group-hover:right-4 transition-all duration-500 ease-out">
                    <ArrowUpRight className="w-8 h-8 text-gold" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
