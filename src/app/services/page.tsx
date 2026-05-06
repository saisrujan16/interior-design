import CTA from "@/components/CTA";

export default function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-obsidian min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mb-20">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Our Expertise</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">
              BEYOND <span className="text-white/50 italic">CONVENTIONAL</span> DESIGN
            </h1>
            <p className="text-xl text-ivory/70 font-light">
              We offer a comprehensive suite of luxury interior design services, executing every project with military precision and avant-garde aesthetic sensibilities.
            </p>
          </div>

          <div className="space-y-16">
            {[
              { id: "01", title: "Turnkey Interior Architecture", desc: "A flawless end-to-end execution model where we handle everything from spatial planning and MEP design to custom furniture and final styling." },
              { id: "02", title: "Bespoke Furniture Design", desc: "Our master craftsmen construct one-of-a-kind furniture pieces tailored exclusively to the dimensions and aura of your space." },
              { id: "03", title: "Smart Home Integration", desc: "We seamlessly weave cutting-edge automation, acoustic engineering, and dynamic lighting systems into the architectural fabric." },
              { id: "04", title: "Immersive VR Visualization", desc: "Experience your future space before construction begins through our hyper-realistic 3D walkthroughs and VR environments." }
            ].map(service => (
              <div key={service.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-white/10 pt-16 group">
                <div className="md:col-span-2">
                  <span className="text-gold font-mono text-3xl">{service.id}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold group-hover:text-gold transition-colors">{service.title}</h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-ivory/60 leading-relaxed text-lg">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <CTA />
    </>
  );
}
