"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CTA from "@/components/CTA";

const posts = [
  {
    id: 1,
    title: "The Future of Spatial Design in 2026",
    excerpt: "Exploring how parametric architecture and AI-driven spatial planning are redefining modern luxury living spaces.",
    category: "Design Trends",
    date: "May 04, 2026",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000",
  },
  {
    id: 2,
    title: "Acoustic Symmetry in Penthouse Architecture",
    excerpt: "Why sound management is the ultimate luxury in high-altitude residential environments.",
    category: "Engineering",
    date: "April 28, 2026",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000",
  },
  {
    id: 3,
    title: "Bespoke Materiality: The Return of Obsidian",
    excerpt: "How dark, matte textures and volcanic glass are becoming the standard for ultra-premium commercial suites.",
    category: "Materials",
    date: "April 15, 2026",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-obsidian min-h-screen relative overflow-hidden">
        
        {/* Ambient background */}
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-black to-black pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mb-24">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Journal & Insights</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 text-ivory">
              ARCHITECTURAL <span className="text-white/50 italic">DISCOURSE</span>
            </h1>
            <p className="text-xl text-ivory/70 font-light leading-relaxed">
              Curated thoughts, emerging trends, and engineering masterclasses from the vanguard of luxury interior design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative mb-6 border border-white/10">
                  <Image 
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                
                <div className="flex items-center gap-4 mb-4 text-xs font-mono tracking-widest uppercase">
                  <span className="text-gold">{post.category}</span>
                  <span className="text-white/30">•</span>
                  <span className="text-white/50">{post.date}</span>
                </div>
                
                <h3 className="text-2xl font-heading font-bold mb-4 text-ivory group-hover:text-gold transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-ivory/60 mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-sm font-bold uppercase tracking-widest text-white/50 group-hover:text-ivory transition-colors">
                  Read Article
                  <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      
      <CTA />
    </>
  );
}
