"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  { value: "15+", label: "Years of Masterclass Experience" },
  { value: "200+", label: "Turnkey Projects Delivered" },
  { value: "100%", label: "Bespoke Premium Quality" },
  { value: "50+", label: "International Design Awards" },
];

export default function TrustIndicators() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 bg-obsidian relative border-b border-white/5" ref={ref}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <span className="text-4xl md:text-6xl font-heading font-bold text-gold">
                {metric.value}
              </span>
              <span className="text-xs md:text-sm text-ivory/60 uppercase tracking-widest max-w-[150px]">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
