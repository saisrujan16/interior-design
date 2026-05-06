"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "The Blueprint",
    subtitle: "Consultation & Vision",
    description: "An exclusive discovery session where we map out your spatial requirements, lifestyle aspirations, and aesthetic desires to form the architectural blueprint.",
  },
  {
    number: "02",
    title: "The Simulation",
    subtitle: "3D & VR Modeling",
    description: "We craft hyper-realistic 3D visualizations and VR walkthroughs, allowing you to experience the futuristic layout and material selections dynamically.",
  },
  {
    number: "03",
    title: "The Engineering",
    subtitle: "Technical Detailing",
    description: "Precise architectural drawings, acoustic balancing, MEP planning, and custom furniture schematics are finalized for absolute structural perfection.",
  },
  {
    number: "04",
    title: "The Reality",
    subtitle: "Execution & Handover",
    description: "Our elite project management team executes the vision with zero compromise, delivering a turnkey masterpiece that redefines your environment.",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-32 bg-black relative overflow-hidden" ref={containerRef}>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-black to-black pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mb-24">
          <span className="text-gold tracking-[0.2em] uppercase text-sm mb-4 block">The Methodology</span>
          <h2 className="text-5xl md:text-7xl font-heading font-bold">
            BLUEPRINT TO <br />
            <span className="text-white/50 italic">REALITY</span>
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated vertical connecting line */}
          <div className="absolute top-0 left-8 md:left-1/2 md:-translate-x-1/2 w-[1px] h-full bg-white/5">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]" 
            />
          </div>

          <div className="space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.number} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:text-left' : 'md:text-right'}`}
                  >
                    <span className="text-gold uppercase tracking-widest text-xs font-bold mb-2 block">{step.subtitle}</span>
                    <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6">{step.title}</h3>
                    <p className="text-ivory/60 leading-relaxed text-lg">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="w-16 h-16 rounded-full bg-black border-2 border-gold flex items-center justify-center z-10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                    >
                      <span className="font-mono text-gold text-sm font-bold">{step.number}</span>
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
