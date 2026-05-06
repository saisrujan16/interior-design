import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CTA from "@/components/CTA";

const projects = [
  {
    id: "01",
    title: "The Obsidian Penthouse",
    location: "Jubilee Hills",
    category: "Residential",
    year: "2025",
    area: "8,500 sq.ft",
    description: "A masterclass in modern luxury, The Obsidian Penthouse blends dark, atmospheric tones with warm metallic accents. The expansive living space features floor-to-ceiling windows, bespoke Italian furniture, and smart home integration, creating a sanctuary above the city skyline.",
    color: "from-neutral-900 to-black",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "02",
    title: "Aura Corporate Suite",
    location: "Financial District",
    category: "Commercial",
    year: "2024",
    area: "12,000 sq.ft",
    description: "Designed for a top-tier investment firm, the Aura Corporate Suite reimagines the traditional office space. It features ergonomic design, acoustic privacy solutions, and a stunning executive boardroom with panoramic city views, perfectly balancing productivity and prestige.",
    color: "from-zinc-900 to-neutral-950",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "03",
    title: "Lumina Villa",
    location: "Banjara Hills",
    category: "Architecture",
    year: "2024",
    area: "15,000 sq.ft",
    description: "Lumina Villa is an architectural marvel that seamlessly integrates indoor and outdoor living. The design emphasizes natural light, using large glass facades and central courtyards. The minimalist interior serves as a canvas for a curated collection of contemporary art.",
    color: "from-stone-900 to-black",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "04",
    title: "Velocity Motors Showroom",
    location: "Madhapur",
    category: "Retail",
    year: "2025",
    area: "20,000 sq.ft",
    description: "An immersive retail experience designed for a luxury automotive brand. The showroom utilizes dynamic lighting and reflective surfaces to highlight the vehicles, while a bespoke lounge area offers clients a premium space to customize their dream car.",
    color: "from-slate-900 to-black",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1554223090-7e482851df45?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1541883769168-3e479a40ee79?auto=format&fit=crop&q=80&w=1600"
    ]
  },
];

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian text-ivory">
        <div className="text-center">
          <h1 className="text-6xl font-heading mb-4 text-gold">404</h1>
          <p className="text-xl mb-8 text-ivory/60">Project not found</p>
          <Link href="/portfolio" className="text-gold uppercase tracking-widest text-sm hover:underline flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const nextProjectIndex = (projects.findIndex((p) => p.id === project.id) + 1) % projects.length;
  const nextProject = projects[nextProjectIndex];

  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 bg-obsidian text-ivory min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12">
            <Link href="/portfolio" className="inline-flex items-center text-ivory/60 hover:text-gold transition-colors text-sm uppercase tracking-widest group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-gold font-mono text-lg mb-4 block">{project.id} {" // "} {project.category}</span>
              <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight">
                {project.title}
              </h1>
              
              <div className="grid grid-cols-2 gap-8 mb-12 border-t border-b border-white/10 py-8">
                <div>
                  <span className="text-ivory/50 uppercase tracking-widest text-xs block mb-2">Location</span>
                  <p className="font-medium text-lg">{project.location}</p>
                </div>
                <div>
                  <span className="text-ivory/50 uppercase tracking-widest text-xs block mb-2">Year</span>
                  <p className="font-medium text-lg">{project.year}</p>
                </div>
                <div>
                  <span className="text-ivory/50 uppercase tracking-widest text-xs block mb-2">Area</span>
                  <p className="font-medium text-lg">{project.area}</p>
                </div>
                <div>
                  <span className="text-ivory/50 uppercase tracking-widest text-xs block mb-2">Category</span>
                  <p className="font-medium text-lg">{project.category}</p>
                </div>
              </div>
              
              <p className="text-lg leading-relaxed text-ivory/80">
                {project.description}
              </p>
            </div>
            
            <div className="lg:col-span-7">
              <div className={`w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden relative bg-gradient-to-br ${project.color} border border-white/5`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="mb-32">
            <h2 className="text-2xl font-heading font-bold mb-8 tracking-wide">GALLERY</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {project.gallery.map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden relative border border-white/5 ${i === 2 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-square md:aspect-[4/3]'}`}>
                  <Image
                    src={img}
                    alt={`${project.title} Gallery Image ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes={i === 2 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next Project */}
          <div className="border-t border-white/10 pt-20 pb-10 text-center">
            <span className="text-ivory/50 uppercase tracking-widest text-sm block mb-6">Next Project</span>
            <Link href={`/portfolio/${nextProject.id}`} className="group inline-block">
              <h3 className="text-4xl md:text-6xl font-heading font-bold mb-4 group-hover:text-gold transition-colors flex items-center justify-center gap-4">
                {nextProject.title}
                <ArrowUpRight className="w-10 h-10 md:w-12 md:h-12 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
              </h3>
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
