"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const projects = [
  { id: "01", title: "The Obsidian Penthouse", cat: "Residential", color: "from-neutral-900 to-black", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" },
  { id: "02", title: "Aura Corporate Suite", cat: "Commercial", color: "from-zinc-900 to-neutral-950", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" },
  { id: "03", title: "Lumina Villa", cat: "Architecture", color: "from-stone-900 to-black", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" },
  { id: "04", title: "Velocity Showroom", cat: "Retail", color: "from-slate-900 to-black", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000" },
];

export default function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const scrollContainer = scrollRef.current;
      if (!scrollContainer) return;

      const totalWidth = scrollContainer.scrollWidth - window.innerWidth;

      gsap.to(scrollContainer, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-black relative overflow-hidden" ref={containerRef}>
      
      <div className="absolute top-10 left-4 md:left-8 z-10 pointer-events-none mix-blend-difference">
        <span className="text-gold tracking-[0.2em] uppercase text-sm mb-2 block">Selected Works</span>
        <h2 className="text-4xl md:text-6xl font-heading font-bold text-ivory">
          PORTFOLIO <span className="italic">SHOWCASE</span>
        </h2>
      </div>

      <div 
        ref={scrollRef} 
        className="flex items-center h-screen w-max px-4 md:px-32 gap-10 md:gap-32 pt-20"
      >
        {projects.map((project) => (
          <div key={project.id} className="w-[85vw] md:w-[60vw] lg:w-[40vw] h-[60vh] md:h-[70vh] flex flex-col justify-center">
            <Link href={`/portfolio/${project.id}`} className="group interactive block w-full h-full relative">
              <div className={`w-full h-[80%] rounded-2xl overflow-hidden relative border border-white/10 bg-gradient-to-br ${project.color}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 768px) 85vw, (max-width: 1024px) 60vw, 40vw"
                />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 via-black to-black opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100">
                  <div className="w-24 h-24 rounded-full glass border border-gold/50 flex items-center justify-center text-gold backdrop-blur-md">
                    <span className="text-xs tracking-widest uppercase">Explore</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <span className="text-gold font-mono text-sm mb-2 block">{project.id} {" // "} {project.cat}</span>
                  <h3 className="text-3xl md:text-4xl font-heading font-bold group-hover:text-gold transition-colors">{project.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:text-gold transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
