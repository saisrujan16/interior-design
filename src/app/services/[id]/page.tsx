import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CTA from "@/components/CTA";

const servicesDetails = [
  {
    id: "turnkey",
    title: "Turnkey Architecture",
    tagline: "End-to-end futuristic execution",
    description: "Our turnkey architecture service encompasses every aspect of your project from conceptual spatial design to the final handover. We ensure zero compromise on quality, seamlessly integrating MEP design, custom furniture, and final styling. Experience a flawless execution model tailored to bring your vision to life.",
    features: [
      "Conceptual Spatial Design",
      "MEP Design & Integration",
      "Custom Furniture & Styling",
      "End-to-End Project Management"
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000",
    color: "from-neutral-900 to-black"
  },
  {
    id: "architectural",
    title: "Spatial Planning",
    tagline: "Avant-garde layouts for elite properties",
    description: "We create avant-garde layouts prioritizing flow, acoustic balance, and symmetry for elite residential and commercial properties. Our spatial planning ensures that every square foot is optimized for both functionality and aesthetic appeal, resulting in harmonious and inspiring environments.",
    features: [
      "Flow Optimization",
      "Acoustic Balance",
      "Symmetry & Proportion",
      "Zoning & Circulation"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
    color: "from-zinc-900 to-neutral-950"
  },
  {
    id: "bespoke",
    title: "Bespoke Furnishing",
    tagline: "Custom-crafted, premium furniture",
    description: "Our master craftsmen construct one-of-a-kind, premium furniture pieces tailored exclusively to the dimensions and aura of your space. We source the rarest materials globally to deliver bespoke furnishings that serve as functional art, elevating your interior to unprecedented heights of luxury.",
    features: [
      "Custom Design & Prototyping",
      "Rare Global Materials",
      "Master Craftsmanship",
      "Seamless Integration"
    ],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000",
    color: "from-stone-900 to-black"
  },
  {
    id: "3d-viz",
    title: "Immersive 3D/VR",
    tagline: "Experience luxury before construction",
    description: "Experience your future space before construction begins through our hyper-realistic 3D walkthroughs and VR environments. Our cutting-edge visualization technology allows you to explore every detail, make informed decisions, and visualize the final outcome with absolute clarity and precision.",
    features: [
      "Hyper-Realistic 3D Renders",
      "Interactive VR Walkthroughs",
      "Material & Lighting Simulation",
      "Real-Time Design Adjustments"
    ],
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000",
    color: "from-slate-900 to-black"
  }
];

export function generateStaticParams() {
  return servicesDetails.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const service = servicesDetails.find((s) => s.id === resolvedParams.id);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian text-ivory">
        <div className="text-center">
          <h1 className="text-6xl font-heading mb-4 text-gold">404</h1>
          <p className="text-xl mb-8 text-ivory/60">Service not found</p>
          <Link href="/services" className="text-gold uppercase tracking-widest text-sm hover:underline flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Services
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = servicesDetails.findIndex((s) => s.id === service.id);
  const nextServiceIndex = (currentIndex + 1) % servicesDetails.length;
  const nextService = servicesDetails[nextServiceIndex];

  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 bg-obsidian text-ivory min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12">
            <Link href="/services" className="inline-flex items-center text-ivory/60 hover:text-gold transition-colors text-sm uppercase tracking-widest group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Services
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-gold font-mono text-lg mb-4 block">0{currentIndex + 1} {" // "} Service</span>
              <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-tight">
                {service.title}
              </h1>
              
              <h2 className="text-2xl text-ivory/80 italic mb-10">
                {service.tagline}
              </h2>
              
              <p className="text-lg leading-relaxed text-ivory/70 mb-12">
                {service.description}
              </p>

              <div className="mb-8">
                <h3 className="text-gold uppercase tracking-widest text-sm mb-6">Key Features</h3>
                <ul className="space-y-4">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-ivory/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold mr-4"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <div className={`w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden relative bg-gradient-to-br ${service.color} border border-white/5`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>
          </div>

          {/* Next Service */}
          <div className="border-t border-white/10 pt-20 pb-10 text-center">
            <span className="text-ivory/50 uppercase tracking-widest text-sm block mb-6">Next Service</span>
            <Link href={`/services/${nextService.id}`} className="group inline-block">
              <h3 className="text-4xl md:text-6xl font-heading font-bold mb-4 group-hover:text-gold transition-colors flex items-center justify-center gap-4">
                {nextService.title}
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
