import Link from "next/link";
import Image from "next/image";
import CTA from "@/components/CTA";

const projects = [
  {
    id: "01",
    title: "The Obsidian Penthouse",
    location: "Jubilee Hills",
    category: "Residential",
    color: "from-neutral-900 to-black",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "02",
    title: "Aura Corporate Suite",
    location: "Financial District",
    category: "Commercial",
    color: "from-zinc-900 to-neutral-950",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "03",
    title: "Lumina Villa",
    location: "Banjara Hills",
    category: "Architecture",
    color: "from-stone-900 to-black",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "04",
    title: "Velocity Motors Showroom",
    location: "Madhapur",
    category: "Retail",
    color: "from-slate-900 to-black",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000"
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-obsidian min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mb-20">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Selected Works</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">
              A LEGACY OF <span className="text-white/50 italic">EXCELLENCE</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project) => (
              <Link href={`/portfolio/${project.id}`} key={project.id} className="group block">
                <div className={`aspect-[4/5] bg-gradient-to-br ${project.color} rounded-2xl relative overflow-hidden mb-6 border border-white/5`}>
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                  
                  <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-gold text-sm tracking-widest uppercase bg-black/80 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">View Project</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-gold transition-colors">{project.title}</h3>
                    <p className="text-ivory/50 uppercase tracking-widest text-sm">{project.location}</p>
                  </div>
                  <span className="text-gold/50 font-mono text-lg">{project.id}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <CTA />
    </>
  );
}
